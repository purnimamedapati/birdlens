document.addEventListener('DOMContentLoaded', () => {
    // 1. File Upload drag & drop
    const dropArea = document.getElementById('drop-area');
    const fileUpload = document.getElementById('file-upload');
    const fileNameDisplay = document.getElementById('file-name');
    const uploadBtn = document.getElementById('upload-btn');
    
    if (dropArea && fileUpload) {
        // Prevent default drag behaviors
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropArea.addEventListener(eventName, preventDefaults, false);
        });
        
        function preventDefaults(e) { e.preventDefault(); e.stopPropagation(); }
        
        ['dragenter', 'dragover'].forEach(eventName => {
            dropArea.addEventListener(eventName, () => dropArea.classList.add('dragover'), false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            dropArea.addEventListener(eventName, () => dropArea.classList.remove('dragover'), false);
        });
        
        dropArea.addEventListener('drop', (e) => {
            let dt = e.dataTransfer; let files = dt.files; handleFiles(files);
        });
        
        fileUpload.addEventListener('change', function() { handleFiles(this.files); });
        
        function handleFiles(files) {
            if (files.length > 0) {
                const fileName = files[0].name;
                fileNameDisplay.textContent = 'Selected File: ' + fileName;
                fileNameDisplay.style.display = 'block';
                // Show continue button dynamically
                if (uploadBtn) uploadBtn.style.display = 'inline-flex';
                
                // Add file to input manually if dropped
                if (fileUpload.files !== files) {
                    const dataTransfer = new DataTransfer();
                    dataTransfer.items.add(files[0]);
                    fileUpload.files = dataTransfer.files;
                }
            }
        }
    }
    
    // 2. Chart.js render for the result page
    const ctx = document.getElementById('resultChart');
    if (ctx && typeof chartActual !== 'undefined' && typeof chartPredicted !== 'undefined') {
        const labels = Array.from({length: chartActual.length}, (_, i) => `Sample ${i+1}`);
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Actual Values',
                        data: chartActual,
                        borderColor: '#10b981', // Emerald
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        borderWidth: 2,
                        tension: 0.3,
                        pointRadius: 4,
                        fill: true
                    },
                    {
                        label: 'Predicted Values',
                        data: chartPredicted,
                        borderColor: '#6366f1', // Indigo
                        backgroundColor: 'rgba(99, 102, 241, 0.0)',
                        borderDash: [5, 5],
                        borderWidth: 2,
                        tension: 0.3,
                        pointRadius: 4,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#f8fafc', font: { family: "'Inter', sans-serif" } }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(11, 15, 25, 0.9)',
                        titleColor: '#f8fafc',
                        bodyColor: '#e2e8f0',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderWidth: 1
                    }
                },
                scales: {
                    y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
                    x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } }
                },
                interaction: { mode: 'index', axis: 'x', intersect: false }
            }
        });
    }
});
