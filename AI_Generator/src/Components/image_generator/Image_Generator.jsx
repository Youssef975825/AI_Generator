import React, { useState } from 'react';
import './Image_Generator.css';
import default_image from '../Assets/default_image.svg';

const Image_Generator = () => {

    const [prompt, setPrompt] = useState(""); 
    const [image_URL, setImageURL] = useState("/");
    const [loading, setLoading] = useState(false);

    const imageGenerator = async () => {
        if(prompt === ""){ 
            return;
        }
    
        setLoading(true);

    const formData = new FormData();
    formData.append("prompt", prompt);
    formData.append("output_format", "webp");

    const response = await fetch("https://api.stability.ai/v2beta/stable-image/generate/core", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${import.meta.env.VITE_STABILITY_API_KEY}`,
            "Accept": "image/*"
        },
        body: formData, 
    });

    if (response.ok) {
        const blob = await response.blob();
        const imageUrl = URL.createObjectURL(blob);
        setImageURL(imageUrl);
    } else {
        const errorData = await response.json();
        console.error("Error From API:", errorData); 
    }
    
    setLoading(false);
};

    return (
        <div className="ai-image-generator">
            <div className="header">AI Image <span>Generator</span></div>
            <div className="img-loading">
                <div className="image">
                    <img src={image_URL === "/" ? default_image : image_URL} alt="Generated" />
                    <div className="loading">
                        <div className={loading ? "loading-bar-full" : "loading-bar"}></div>
                        <div className={loading ? "loading-text" : "display-none" }>Loading...</div>
                    </div>
                </div>
            </div>

            <div className="search-box">
                <input 
                    type="text" 
                    className="search-input" 
                    placeholder="Describe the image..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />
                <div className="generate-btn" onClick={imageGenerator}>Generate</div>
            </div>
        </div>
    );
};

export default Image_Generator;