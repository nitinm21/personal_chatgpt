import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request) {
    try {
        const { messages, model, reasoning_effort, system_prompt } = await request.json();

        // Build the input array for the Responses API
        const input = [];

        // Add system prompt as developer message if provided
        if (system_prompt) {
            input.push({ role: 'developer', content: system_prompt });
        }

        const userMessages = messages.map((msg) => {
            // Handle messages with file attachments (images)
            if (msg.attachments && msg.attachments.length > 0) {
                const content = [];
                if (msg.content) {
                    content.push({ type: 'input_text', text: msg.content });
                }
                for (const attachment of msg.attachments) {
                    if (attachment.type === 'image') {
                        content.push({
                            type: 'input_image',
                            image_url: attachment.data,
                        });
                    } else {
                        // For non-image files, include as text
                        content.push({
                            type: 'input_text',
                            text: `[File: ${attachment.name}]\n${attachment.data}`,
                        });
                    }
                }
                return { role: msg.role, content };
            }
            return { role: msg.role, content: msg.content };
        });
        input.push(...userMessages);

        // Build request params
        const params = {
            model: model || 'gpt-5.4',
            input,
            stream: true,
        };

        // Add reasoning effort if specified
        if (reasoning_effort && reasoning_effort !== 'none') {
            params.reasoning = { effort: reasoning_effort };
        }

        const stream = await openai.responses.create(params);

        // Create a readable stream to send SSE
        const encoder = new TextEncoder();
        const readable = new ReadableStream({
            async start(controller) {
                try {
                    for await (const event of stream) {
                        if (event.type === 'response.output_text.delta') {
                            const data = JSON.stringify({ type: 'delta', text: event.delta });
                            controller.enqueue(encoder.encode(`data: ${data}\n\n`));
                        } else if (event.type === 'response.completed') {
                            const data = JSON.stringify({ type: 'done' });
                            controller.enqueue(encoder.encode(`data: ${data}\n\n`));
                            controller.close();
                        }
                    }
                } catch (error) {
                    const data = JSON.stringify({ type: 'error', message: error.message });
                    controller.enqueue(encoder.encode(`data: ${data}\n\n`));
                    controller.close();
                }
            },
        });

        return new Response(readable, {
            headers: {
                'Content-Type': 'text/event-stream',
                'Cache-Control': 'no-cache',
                Connection: 'keep-alive',
            },
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
