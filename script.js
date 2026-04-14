document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const previewDisplay = document.getElementById('preview-display');
    const headlineInput = document.getElementById('headline');
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');

    // Handle File Selection
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    function handleFile(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            previewDisplay.innerHTML = `<img src="${e.target.result}" style="width:100%; height:100%; object-fit:cover; opacity: 0.6;">
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); text-align:center;">
                <p style="font-weight:bold; text-shadow: 0 5px 15px rgba(0,0,0,0.5)">IMAGE READY FOR AI ENHANCEMENT</p>
            </div>`;
        };
        reader.readAsDataURL(file);
    }

    // Simulate AI Generation
    generateBtn.addEventListener('click', () => {
        const headline = headlineInput.value.trim();
        
        if (!headline) {
            alert('Please enter a headline first!');
            return;
        }

        // Processing Mode
        generateBtn.disabled = true;
        const originalText = generateBtn.querySelector('.btn-text').textContent;
        generateBtn.querySelector('.btn-text').textContent = 'ANALYZING SUBJECT & OPTIMIZING CTR...';
        
        previewDisplay.innerHTML += `<div class="ai-overlay" style="position:absolute; inset:0; background:rgba(112,0,255,0.2); backdrop-filter:blur(5px); display:flex; align-items:center; justify-content:center; flex-direction:column; gap:1rem;">
            <div class="spinner" style="width:40px; height:40px; border:3px solid var(--accent); border-top-color:transparent; border-radius:50%; animation: spin 1s linear infinite;"></div>
            <p style="font-weight:700; letter-spacing:1px; font-size:0.8rem;">DETECTING EMOTIONS...</p>
        </div>`;

        // Inject animation style
        if (!document.getElementById('spin-style')) {
            const style = document.createElement('style');
            style.id = 'spin-style';
            style.innerHTML = `@keyframes spin { to { transform: rotate(360deg); } }`;
            document.head.appendChild(style);
        }

        // Simulate multi-step processing
        setTimeout(() => {
            generateBtn.querySelector('.btn-text').textContent = 'APPLYING CINEMATIC COLOR GRADING...';
            previewDisplay.querySelector('p').textContent = 'ENHANCING LIGHTING...';
        }, 1500);

        setTimeout(() => {
            generateBtn.querySelector('.btn-text').textContent = 'RENDERING 4K ASSETS...';
            previewDisplay.querySelector('p').textContent = 'OPTIMIZING TEXT HIERARCHY...';
        }, 3000);

        setTimeout(() => {
            generateBtn.disabled = false;
            generateBtn.querySelector('.btn-text').textContent = originalText;
            
            // Final message
            previewDisplay.innerHTML = `
                <div style="text-align:center; padding: 2rem;">
                    <h2 style="color:var(--accent); margin-bottom:1rem;">Design Request Finalized!</h2>
                    <p style="font-size: 0.9rem; color: var(--text-dim); line-height: 1.5;">
                        The AI parameters have been tuned. <br>
                        <strong>Returning back to terminal/chat to render the final Ultra-HD artifact...</strong>
                    </p>
                </div>
            `;
        }, 4500);
    });
});
