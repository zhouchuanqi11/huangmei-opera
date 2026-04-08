// 扩展歌词功能
class LyricsPlayer {
    constructor() {
        this.lyrics = [];
        this.currentTime = 0;
        this.isPlaying = false;
        this.interval = null;
    }
    
    loadLyrics(lyricsData) {
        this.lyrics = lyricsData;
        this.renderLyrics();
    }
    
    renderLyrics() {
        const container = document.querySelector('.lyrics-container');
        container.innerHTML = this.lyrics
            .map(lyric => `<p class="lyric-line" data-time="${lyric.time}">${lyric.text}</p>`)
            .join('');
    }
    
    start() {
        this.isPlaying = true;
        this.currentTime = 0;
        
        this.interval = setInterval(() => {
            if (!this.isPlaying) return;
            
            this.currentTime += 0.1; // 每100ms增加0.1秒
            this.updateHighlight();
            
            // 如果到达最后一句歌词，停止
            if (this.currentTime > this.lyrics[this.lyrics.length - 1].time + 5) {
                this.stop();
            }
        }, 100);
    }
    
    stop() {
        this.isPlaying = false;
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }
    
    updateHighlight() {
        const lines = document.querySelectorAll('.lyric-line');
        let currentLine = null;
        
        lines.forEach(line => {
            line.classList.remove('active');
            const time = parseFloat(line.dataset.time);
            
            if (time <= this.currentTime) {
                currentLine = line;
            }
        });
        
        if (currentLine) {
            currentLine.classList.add('active');
            
            // 自动滚动到当前歌词
            const container = document.querySelector('.lyrics-container');
            const lineTop = currentLine.offsetTop;
            const containerHeight = container.clientHeight;
            
            if (lineTop > containerHeight / 2) {
                container.scrollTop = lineTop - containerHeight / 2;
            }
        }
    }
}

// 初始化歌词播放器
const lyricsPlayer = new LyricsPlayer();

// 示例歌词数据
const sampleLyrics = [
    { time: 0, text: '树上的鸟儿成双对' },
    { time: 3, text: '绿水青山带笑颜' },
    { time: 6, text: '随手摘下花一朵' },
    { time: 9, text: '我与娘子戴发间' },
    { time: 12, text: '从今不再受那奴役苦' },
    { time: 15, text: '夫妻双双把家还' },
    { time: 18, text: '你耕田来我织布' },
    { time: 21, text: '我挑水来你浇园' },
    { time: 24, text: '寒窑虽破能避风雨' },
    { time: 27, text: '夫妻恩爱苦也甜' }
];

// 加载示例歌词
lyricsPlayer.loadLyrics(sampleLyrics);

// 歌词播放控制
document.addEventListener('DOMContentLoaded', () => {
    const playBtn = document.getElementById('playBtn');
    const lyricsToggle = document.getElementById('lyricsToggle');
    
    playBtn.addEventListener('click', () => {
        if (lyricsPlayer.isPlaying) {
            lyricsPlayer.stop();
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        } else {
            lyricsPlayer.start();
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }
    });
    
    lyricsToggle.addEventListener('click', () => {
        const display = document.getElementById('lyricsDisplay');
        display.classList.toggle('active');
    });
});