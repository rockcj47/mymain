document.addEventListener('DOMContentLoaded', () => {
    const jpgInput = document.getElementById('jpg-input');
    const uploadBtn = document.getElementById('upload-btn');
    const imagePreview = document.getElementById('image-preview');
    const convertBtn = document.getElementById('convert-btn');
    const downloadLink = document.getElementById('download-link');

    let uploadedImage = null;

    uploadBtn.addEventListener('click', () => {
        jpgInput.click();
    });

    jpgInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file && file.type === 'image/jpeg') {
            const reader = new FileReader();
            reader.onload = (e) => {
                imagePreview.src = e.target.result;
                imagePreview.style.display = 'block';
                convertBtn.disabled = false;
                uploadedImage = new Image();
                uploadedImage.src = e.target.result;
                downloadLink.classList.add('hidden');
            };
            reader.readAsDataURL(file);
        } else {
            alert('Please upload a valid JPG file.');
        }
    });

    convertBtn.addEventListener('click', () => {
        if (uploadedImage) {
            const canvas = document.createElement('canvas');
            canvas.width = uploadedImage.width;
            canvas.height = uploadedImage.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(uploadedImage, 0, 0);

            canvas.toBlob((blob) => {
                const url = URL.createObjectURL(blob);
                downloadLink.href = url;
                downloadLink.classList.remove('hidden');
                convertBtn.disabled = true;
            }, 'image/png');
        }
    });
});
