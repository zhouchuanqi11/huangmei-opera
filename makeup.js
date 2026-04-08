// 虚拟扮装功能
const makeupCanvas = document.getElementById('makeupCanvas');
const ctx = makeupCanvas.getContext('2d');
const previewPlaceholder = document.getElementById('previewPlaceholder');
const photoUpload = document.getElementById('photoUpload');
const takePhotoBtn = document.getElementById('takePhoto');
const roleBtns = document.querySelectorAll('.role-btn');
const saveImageBtn = document.getElementById('saveImage');
const shareImageBtn = document.getElementById('shareImage');

// 初始化Canvas
makeupCanvas.width = 400;
makeupCanvas.height = 500;

// 当前状态
let currentUserImage = null;
let currentRole = 'female1';
const roles = {
    female1: {
        name: '花旦',
        makeup: 'images/makeup-female1.png',
        offsetX: 0,
        offsetY: 0,
        scale: 1
    },
    male1: {
        name: '小生',
        makeup: 'images/makeup-male1.png',
        offsetX: 0,
        offsetY: 0,
        scale: 1
    },
    female2: {
        name: '青衣',
        makeup: 'images/makeup-female2.png',
        offsetX: 0,
        offsetY: 0,
        scale: 1
    }
};

// 加载角色妆容图片
const roleImages = {};
Object.keys(roles).forEach(role => {
    const img = new Image();
    img.src = roles[role].makeup;
    roleImages[role] = img;
});

// 角色切换
roleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        roleBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentRole = btn.dataset.role;
        renderMakeup();
    });
});

// 上传照片
photoUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            currentUserImage = new Image();
            currentUserImage.onload = () => {
                previewPlaceholder.style.display = 'none';
                renderMakeup();
            };
            currentUserImage.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

// 拍照功能
takePhotoBtn.addEventListener('click', async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        const video = document.createElement('video');
        video.srcObject = stream;
        video.play();
        
        // 创建拍照按钮
        const captureBtn = document.createElement('button');
        captureBtn.textContent = '拍照';
        captureBtn.className = 'btn btn-primary';
        captureBtn.style.position = 'absolute';
        captureBtn.style.bottom = '20px';
        captureBtn.style.left = '50%';
        captureBtn.style.transform = 'translateX(-50%)';
        
        // 创建预览容器
        const cameraPreview = document.createElement('div');
        cameraPreview.style.position = 'fixed';
        cameraPreview.style.top = '0';
        cameraPreview.style.left = '0';
        cameraPreview.style.right = '0';
        cameraPreview.style.bottom = '0';
        cameraPreview.style.background = 'rgba(0,0,0,0.8)';
        cameraPreview.style.zIndex = '2000';
        cameraPreview.style.display = 'flex';
        cameraPreview.style.alignItems = 'center';
        cameraPreview.style.justifyContent = 'center';
        
        video.style.width = '100%';
        video.style.maxWidth = '500px';
        video.style.borderRadius = '10px';
        
        cameraPreview.appendChild(video);
        cameraPreview.appendChild(captureBtn);
        document.body.appendChild(cameraPreview);
        
        // 拍照
        captureBtn.addEventListener('click', () => {
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0);
            
            currentUserImage = new Image();
            currentUserImage.onload = () => {
                previewPlaceholder.style.display = 'none';
                renderMakeup();
                document.body.removeChild(cameraPreview);
                stream.getTracks().forEach(track => track.stop());
            };
            currentUserImage.src = canvas.toDataURL('image/png');
        });
        
    } catch (err) {
        alert('无法访问摄像头: ' + err.message);
    }
});

// 渲染妆容合成
function renderMakeup() {
    if (!currentUserImage) return;
    
    ctx.clearRect(0, 0, makeupCanvas.width, makeupCanvas.height);
    
    // 绘制用户照片
    const scale = Math.min(
        makeupCanvas.width / currentUserImage.width,
        makeupCanvas.height / currentUserImage.height
    );
    const x = (makeupCanvas.width - currentUserImage.width * scale) / 2;
    const y = (makeupCanvas.height - currentUserImage.height * scale) / 2;
    
    ctx.drawImage(
        currentUserImage,
        x, y,
        currentUserImage.width * scale,
        currentUserImage.height * scale
    );
    
    // 绘制妆容
    const makeupImg = roleImages[currentRole];
    if (makeupImg.complete) {
        const role = roles[currentRole];
        ctx.drawImage(
            makeupImg,
            x + role.offsetX,
            y + role.offsetY,
            currentUserImage.width * scale * role.scale,
            currentUserImage.height * scale * role.scale
        );
    }
}

// 保存图片
saveImageBtn.addEventListener('click', () => {
    if (!currentUserImage) {
        alert('请先上传照片');
        return;
    }
    
    const link = document.createElement('a');
    link.download = `黄梅戏扮装-${roles[currentRole].name}.png`;
    link.href = makeupCanvas.toDataURL('image/png');
    link.click();
});

// 分享功能
shareImageBtn.addEventListener('click', async () => {
    if (!currentUserImage) {
        alert('请先上传照片');
        return;
    }
    
    if (navigator.share) {
        try {
            makeupCanvas.toBlob(async (blob) => {
                const file = new File([blob], '黄梅戏扮装.png', { type: 'image/png' });
                await navigator.share({
                    files: [file],
                    title: '我的黄梅戏扮装',
                    text: `我在黄梅戏数字艺术馆体验了${roles[currentRole].name}扮装！`
                });
            });
        } catch (err) {
            console.log('分享失败:', err);
        }
    } else {
        alert('当前浏览器不支持分享功能，请保存图片后手动分享。');
    }
});

// 初始化Canvas大小
function resizeCanvas() {
    const container = makeupCanvas.parentElement;
    makeupCanvas.width = container.clientWidth;
    makeupCanvas.height = container.clientHeight;
    renderMakeup();
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();