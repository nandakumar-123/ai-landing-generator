import React, { useState } from 'react'
import axios from 'axios'
require('dotenv').config();

const Home = () => {
    const [idea, setIdea] = useState("");
    const [category, setCategory] = useState("AI SaaS");
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);

    const handelGenerate = async () => {
        setLoading(true);
        setResult("");

        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openai/gpt-3.5-turbo",
                messages: [
                    {
                       role: "user",
                            content: `write a clean and responsive html and tailwind and react landing page for a ${category} product called "${idea}"
                            The page should include:
                            -a bold heading
                            -a short subheading
                            -three features cards
                            -a call-to-action button
                            use plain html and css and js. return only valid html.`
                    },
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,

                    "Content-Type": "application/json",
                    "HTTP-Referer": "http://localhost:5173/"
                }
            }
        );
        setResult(response.data.choices[0].message.content);
        setLoading(false);
    };

    const copyCode = () => {
        navigator.clipboard.writeText(result);
        alert("Copied to clipboard!");
    };

    return (
        <div className='min-h-screen bg-gray-300 px-4 py-10 font-sans'>
            <div className='max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8'>
                <h1 className='text-3xl font-bold text-center text-purple-700 mb-6'>
                    AI landing page generator
                </h1>

                <input
                    type="text"
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder='Enter your product idea (e.g: travel, shopping)'
                    className='w-full border p-3 border-gray-300 rounded-lg mb-4'
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className='w-full p-3 border-gray-300 rounded-lg mb-4'
                >
                    <option value="AI SaaS">AI SaaS</option>
                    <option value="Productivity Tool">Productivity Tool</option>
                    <option value="Startup">Startup</option>
                </select>

                <button
                    className='w-full bg-purple-700 text-white font-bold py-3 rounded-lg hover:bg-purple-800'
                    onClick={handelGenerate}
                >
                    {loading ? "Generating..." : "Generate landing page"}
                </button>

                {result && (
                    <div className='mt-10'>
                        <h2 className='text-xl font-bold mb-3'>Live Preview</h2>
                        <div
                            className='border p-5 rounded-lg mb-2'
                            dangerouslySetInnerHTML={{ __html: result }}
                        />
                    </div>
                )}

                <div className='mt-6'>
                    <h3 className='text-lg font-semibold mb-2'>Html Code:</h3>
                    <button
                        className='px-4 py-2 bg-gray-700 text-white font-bold rounded-lg hover:bg-gray-800'
                        onClick={copyCode}
                    >
                        Copy Code
                    </button>
                    <pre className='bg-black text-white p-4 text-sm rounded-lg overflow-x-auto mt-6'>
{result}
                    </pre>
                </div>
            </div>
        </div>
    );
};

export default Home;