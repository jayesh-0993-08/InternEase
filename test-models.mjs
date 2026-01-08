import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = 'AIzaSyDyqvEYJK6BeHHG5NZX4k2hZWNh5XS5cLg';
const genAI = new GoogleGenerativeAI(apiKey);

async function listModels() {
    try {
        // Attempt to use the model that usually works to see if we can even connect
        // Or just list them if the SDK supports it manager-side, but standard SDK
        // doesn't always expose listModels directly easily in the client-facing part.
        // Actually, looking at docs, standard node/web client might not expose listModels generic.
        // Let's try a direct fetch to the API endpoint for listing models.

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const data = await response.json();

        console.log('Available Models:');
        if (data.models) {
            console.log('Available Models:');
            data.models.forEach(m => {
                if (m.name.includes('1.5')) {
                    console.log('Found 1.5 model:', m.name);
                }
                console.log(m.name);
            });
        }
        else {
            console.log('No models found or error:', data);
        }
    } catch (error) {
        console.error('Error listing models:', error);
    }
}

listModels();
