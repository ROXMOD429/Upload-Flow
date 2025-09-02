const fileInput = document.getElementById('fileInput');
const uploadBtn = document.getElementById('uploadBtn');
const linkContainer = document.getElementById('linkContainer');
const fileLink = document.getElementById('fileLink');
const copyBtn = document.getElementById('copyBtn');

uploadBtn.addEventListener('click', () => {
    if(fileInput.files.length === 0){
        alert('الرجاء اختيار ملف واحد على الأقل');
        return;
    }
    alert('للحصول على رابط حقيقي، قم برفع الملفات على GitHub Pages أو Netlify. بعد رفعها، انسخ الرابط وأدخله هنا.');

    const exampleLink = prompt('ضع رابط الموقع بعد رفع الملفات هنا:');
    if(exampleLink){
        fileLink.value = exampleLink;
        linkContainer.style.display = 'block';
    }
});

copyBtn.addEventListener('click', () => {
    fileLink.select();
    document.execCommand('copy');
    alert('تم نسخ الرابط!');
});