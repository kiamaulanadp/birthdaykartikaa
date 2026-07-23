/**
 * Core Interactions for Kartika's Birthday Gift Website
 * Authored by Kia Maul
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Secret Code Gate Authentication
    // ----------------------------------------------------
    const targetPasscode = '161022';
    let enteredPasscode = [];
    const dots = [
        document.getElementById('dot-1'),
        document.getElementById('dot-2'),
        document.getElementById('dot-3'),
        document.getElementById('dot-4'),
        document.getElementById('dot-5'),
        document.getElementById('dot-6')
    ];
    const gateContainer = document.getElementById('passcode-gate');
    const loadingScreen = document.getElementById('loading-screen');
    const giftScreen = document.getElementById('gift-screen');
    const mainContent = document.getElementById('main-content');

    const updateDots = () => {
        dots.forEach((dot, idx) => {
            if (idx < enteredPasscode.length) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    const handleKeyPress = (num) => {
        if (enteredPasscode.length < 6) {
            enteredPasscode.push(num);
            updateDots();

            if (enteredPasscode.length === 6) {
                const combined = enteredPasscode.join('');
                if (combined === targetPasscode) {
                    setTimeout(() => {
                        gateContainer.style.opacity = '0';
                        setTimeout(() => {
                            gateContainer.style.display = 'none';
                            showLoadingScreen();
                        }, 800);
                    }, 300);
                } else {
                    setTimeout(() => {
                        dots.forEach(dot => dot.classList.add('error'));
                        setTimeout(() => {
                            dots.forEach(dot => dot.classList.remove('error'));
                            enteredPasscode = [];
                            updateDots();
                        }, 500);
                    }, 200);
                }
            }
        }
    };

    const handleBackspace = () => {
        if (enteredPasscode.length > 0) {
            enteredPasscode.pop();
            updateDots();
        }
    };

    const handleClear = () => {
        enteredPasscode = [];
        updateDots();
    };

    document.querySelectorAll('.num-btn[data-value]').forEach(btn => {
        btn.addEventListener('click', () => {
            handleKeyPress(btn.getAttribute('data-value'));
        });
    });

    document.getElementById('numpad-del').addEventListener('click', handleBackspace);
    document.getElementById('numpad-clear').addEventListener('click', handleClear);

    document.addEventListener('keydown', (e) => {
        if (gateContainer.style.display === 'none') return;
        if (e.key >= '0' && e.key <= '9') {
            handleKeyPress(e.key);
        } else if (e.key === 'Backspace') {
            handleBackspace();
        } else if (e.key === 'Escape' || e.key === 'Delete') {
            handleClear();
        }
    });

    // ----------------------------------------------------
    // 2. Loading Transitions & Gift Opening
    // ----------------------------------------------------
    const showLoadingScreen = () => {
        loadingScreen.classList.add('visible');
        setTimeout(() => {
            loadingScreen.classList.remove('visible');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                showGiftScreen();
            }, 500);
        }, 2200);
    };

    const showGiftScreen = () => {
        giftScreen.classList.add('visible');
    };

    const giftBox = document.getElementById('clickable-gift');
    const giftLoadingText = document.getElementById('gift-loading-text');

    giftBox.addEventListener('click', () => {
        if (giftBox.classList.contains('opened')) return;

        giftBox.classList.add('shake');
        giftLoadingText.classList.add('visible');

        // Start background music when user clicks the gift box
        initYTPlayers();

        setTimeout(() => {
            giftBox.classList.remove('shake');
            giftBox.classList.add('opened');
            triggerBurstParticles();

            setTimeout(() => {
                giftScreen.style.opacity = '0';
                setTimeout(() => {
                    giftScreen.style.display = 'none';
                    revealMainContent();
                }, 600);
            }, 1500);
        }, 800);
    });

    const revealMainContent = () => {
        mainContent.classList.add('visible');
        handleScrollReveal();
    };

    // ----------------------------------------------------
    // 3. Falling Flower Petals & Hearts Background Canvas
    // ----------------------------------------------------
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');

    let particles = [];
    const maxParticles = 40;

    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Petal {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height - canvas.height;
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.size = Math.random() * 8 + 6;
            this.speedY = Math.random() * 1 + 0.6;
            this.speedX = Math.random() * 1 - 0.5;
            this.angle = Math.random() * 360;
            this.spinSpeed = Math.random() * 1.5 - 0.75;
            this.type = Math.random() > 0.4 ? 'petal' : 'heart';
            this.color = this.type === 'petal' ?
                `rgba(226, 143, 157, ${Math.random() * 0.4 + 0.3})` :
                `rgba(223, 177, 91, ${Math.random() * 0.3 + 0.2})`;
            this.swingWidth = Math.random() * 20 + 10;
            this.swingSpeed = Math.random() * 0.02 + 0.01;
            this.swingOffset = Math.random() * Math.PI * 2;
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.y * this.swingSpeed + this.swingOffset) * 0.5;
            this.angle += this.spinSpeed;

            if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 4;
            ctx.shadowColor = this.color;

            if (this.type === 'petal') {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(this.size * 0.8, -this.size * 0.5, this.size, 0);
                ctx.quadraticCurveTo(this.size * 0.5, this.size * 0.8, 0, 0);
                ctx.fill();
            } else {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.bezierCurveTo(-this.size / 2, -this.size / 2, -this.size, 0, 0, this.size * 0.8);
                ctx.bezierCurveTo(this.size, 0, this.size / 2, -this.size / 2, 0, 0);
                ctx.fill();
            }
            ctx.restore();
        }
    }

    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Petal());
    }

    const triggerBurstParticles = () => {
        for (let i = 0; i < 40; i++) {
            const burst = new Petal();
            burst.x = canvas.width / 2;
            burst.y = canvas.height / 2;
            burst.speedY = (Math.random() - 0.5) * 8;
            burst.speedX = (Math.random() - 0.5) * 8;
            particles.push(burst);

            setTimeout(() => {
                const idx = particles.indexOf(burst);
                if (idx > -1) particles.splice(idx, 1);
            }, 3000);
        }
    };

    const animateParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    };
    animateParticles();

    // ----------------------------------------------------
    // 4. Scroll Indicator, Progress Bar & Pop-up Modal
    // ----------------------------------------------------
    const scrollProgress = document.getElementById('scroll-progress');
    const bdayModal = document.getElementById('birthday-modal');
    let modalShown = false;

    window.addEventListener('scroll', () => {
        const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScrollHeight > 0) {
            const percentage = (window.scrollY / totalScrollHeight) * 100;
            scrollProgress.style.width = percentage + '%';
        }

        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 60) {
            if (!modalShown) {
                bdayModal.classList.add('visible');
                modalShown = true;
            }
        }
    });

    document.getElementById('modal-close-btn').addEventListener('click', () => {
        bdayModal.classList.remove('visible');
    });

    // ----------------------------------------------------
    // 5. Digital Bouquet Messages
    // ----------------------------------------------------
    const bouquetMessages = {
        rose: {
            title: "Mawar Merah",
            icon: "🌹",
            text: "Seperti mawar yang mekar dengan indah, cintaku kepadamu terus tumbuh semakin kuat dan indah setiap hari."
        },
        sunflower: {
            title: "Bunga Matahari",
            icon: "🌻",
            text: "Kamu adalah matahariku, yang selalu menyinari hari-hariku dengan kehangatan dan senyummu yang cerah."
        },
        sakura: {
            title: "Bunga Sakura",
            icon: "🌸",
            text: "Setiap kelopak sakura mengingatkanku akan kelembutanmu dan keindahan setiap detik yang kuhabiskan bersamamu."
        },
        tulip: {
            title: "Bunga Tulip",
            icon: "🌷",
            text: "Kecantikanmu yang anggun selalu membuatku terpana. Selamat ulang tahun untuk orang tercantik di hidupku."
        },
        orchid: {
            title: "Bunga Anggrek",
            icon: "💮",
            text: "Cinta kita itu langka dan berharga, persis seperti keindahan anggrek yang mekar sempurna."
        },
        lavender: {
            title: "Bunga Lavender",
            icon: "🪻",
            text: "Kehadiranmu selalu memberikan ketenangan dan kenyamanan yang membuatku merasa pulang."
        },
        daisy: {
            title: "Bunga Daisy",
            icon: "🌼",
            text: "Kepolosan dan ketulusan cintamu adalah hal yang paling berharga dan ingin kujaga selamanya."
        }
    };

    const bouquetMsgCard = document.getElementById('bouquet-msg-card');
    const flowerIcon = document.getElementById('flower-icon');
    const flowerTitle = document.getElementById('flower-title');
    const flowerText = document.getElementById('flower-text');

    const revealFlowerMessage = (flower) => {
        const type = flower.getAttribute('data-flower');
        const data = bouquetMessages[type];
        if (!data) return;

        bouquetMsgCard.classList.remove('active');
        setTimeout(() => {
            flowerIcon.innerText = data.icon;
            flowerTitle.innerText = data.title;
            flowerText.innerText = data.text;
            bouquetMsgCard.classList.add('active');
        }, 300);
    };

    // Bunga tersebar acak di sekitar dasar vas, lalu bisa diseret satu per satu
    // ke ujung tangkainya masing-masing sampai "pas" pada tempatnya.
    const flowerStage = document.querySelector('.flower-stage');

    document.querySelectorAll('.flower-item').forEach(flower => {
        const targetLeft = parseFloat(flower.style.left);
        const targetTop = parseFloat(flower.style.top);

        const randLeft = 35 + Math.random() * 210;
        const randTop = 285 + Math.random() * 75;
        const randRotate = (Math.random() * 50 - 25).toFixed(1);

        flower.style.left = `${randLeft}px`;
        flower.style.top = `${randTop}px`;
        flower.style.setProperty('--rot', `${randRotate}deg`);
        flower.classList.add('scattered');

        let dragging = false;
        let moved = false;
        let startX = 0, startY = 0, origLeft = 0, origTop = 0;

        const getPoint = (e) => {
            if (e.touches && e.touches.length) {
                return { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }
            return { x: e.clientX, y: e.clientY };
        };

        const onPointerDown = (e) => {
            dragging = true;
            moved = false;
            const p = getPoint(e);
            startX = p.x;
            startY = p.y;
            origLeft = parseFloat(flower.style.left);
            origTop = parseFloat(flower.style.top);
            flower.classList.add('dragging');
            e.preventDefault();
        };

        const onPointerMove = (e) => {
            if (!dragging) return;
            const p = getPoint(e);
            const dx = p.x - startX;
            const dy = p.y - startY;
            if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;

            const rect = flowerStage.getBoundingClientRect();
            const scaleX = 280 / rect.width;
            const scaleY = 380 / rect.height;

            flower.style.left = `${origLeft + dx * scaleX}px`;
            flower.style.top = `${origTop + dy * scaleY}px`;
            e.preventDefault();
        };

        const onPointerUp = () => {
            if (!dragging) return;
            dragging = false;
            flower.classList.remove('dragging');

            if (moved) {
                const curLeft = parseFloat(flower.style.left);
                const curTop = parseFloat(flower.style.top);
                const dist = Math.hypot(curLeft - targetLeft, curTop - targetTop);

                if (dist < 26) {
                    flower.style.left = `${targetLeft}px`;
                    flower.style.top = `${targetTop}px`;
                    flower.classList.remove('scattered');
                    flower.classList.add('placed');
                }
            }

            revealFlowerMessage(flower);
        };

        flower.addEventListener('mousedown', onPointerDown);
        flower.addEventListener('touchstart', onPointerDown, { passive: false });
        window.addEventListener('mousemove', onPointerMove);
        window.addEventListener('touchmove', onPointerMove, { passive: false });
        window.addEventListener('mouseup', onPointerUp);
        window.addEventListener('touchend', onPointerUp);
    });

    // ----------------------------------------------------
    // 6. Photo Gallery Lightbox
    // ----------------------------------------------------
    const photoLightbox = document.getElementById('photo-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');

    document.querySelectorAll('.polaroid-card').forEach(card => {
        card.addEventListener('click', () => {
            const largeUrl = card.getAttribute('data-large');
            const caption = card.querySelector('.polaroid-caption').innerText;

            lightboxImg.src = largeUrl;
            lightboxCaption.innerText = caption;
            photoLightbox.classList.add('visible');
        });
    });

    const closeLightbox = () => {
        photoLightbox.classList.remove('visible');
    };

    document.getElementById('lightbox-close-btn').addEventListener('click', closeLightbox);
    photoLightbox.addEventListener('click', (e) => {
        if (e.target === photoLightbox) {
            closeLightbox();
        }
    });

    // ----------------------------------------------------
    // 7. Scroll Reveal for All Elements
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal-on-scroll, .timeline-item, .love-reason-card');

    const handleScrollReveal = () => {
        const triggerBottom = window.innerHeight * 0.9;

        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('revealed');
            }
        });
    };

    window.addEventListener('scroll', handleScrollReveal);

    // ----------------------------------------------------
    // 8. Custom Music Player (YouTube IFrame API)
    // ----------------------------------------------------
    const playlist = [{
            title: "Old Love",
            artist: "yuji / Putri Dahlia",
            ytId: "SctrVF37GAQ",
            cover: "https://img.youtube.com/vi/SctrVF37GAQ/mqdefault.jpg"
        },
        {
            title: "everything u are",
            artist: "Hindia",
            ytId: "lB8ASupNtlw",
            cover: "https://img.youtube.com/vi/lB8ASupNtlw/mqdefault.jpg"
        },
        {
            title: "Sempurna",
            artist: "Andra and The Backbone",
            ytId: "Wf9t_O-dYc0",
            cover: "https://img.youtube.com/vi/Wf9t_O-dYc0/mqdefault.jpg"
        },
        {
            title: "Bergema Sampai Selamanya",
            artist: "Nadhif Basalamah",
            ytId: "g0c7FeMn5lE",
            cover: "https://img.youtube.com/vi/g0c7FeMn5lE/mqdefault.jpg"
        }
    ];

    const BACKSOUND_YT_ID = 'QqJ-Vp8mvbk';

    let currentTrackIdx = 0;
    let bgYTPlayer = null;
    let trackYTPlayer = null;
    let isTrackPlaying = false;
    let trackProgressInterval = null;
    let bgReady = false;

    const musicBtn = document.getElementById('music-btn');
    const playerDisc = document.getElementById('player-disc');
    const playerCover = document.getElementById('player-cover');
    const playerTitle = document.getElementById('player-title');
    const playerArtist = document.getElementById('player-artist');
    const progressFill = document.getElementById('progress-fill');
    const timeCurrent = document.getElementById('time-current');
    const timeTotal = document.getElementById('time-total');
    const progressWrapper = document.getElementById('progress-wrapper');
    const btnPrev = document.getElementById('btn-prev');
    const btnPlay = document.getElementById('btn-play');
    const btnNext = document.getElementById('btn-next');
    const playIcon = document.getElementById('play-icon');
    const playlistList = document.getElementById('playlist-list');

    const formatTime = (secs) => {
        if (!secs || isNaN(secs)) return '0:00';
        const m = Math.floor(secs / 60);
        const s = Math.floor(secs % 60);
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    window.onYouTubeIframeAPIReady = () => {
        // Background player (Monokrom - Tulus)
        bgYTPlayer = new YT.Player('yt-bg-player', {
            videoId: BACKSOUND_YT_ID,
            playerVars: {
                autoplay: 0,
                loop: 1,
                playlist: BACKSOUND_YT_ID,
                controls: 0,
                disablekb: 1,
                iv_load_policy: 3,
                modestbranding: 1,
                rel: 0
            },
            events: {
                onReady: () => {
                    bgYTPlayer.setVolume(30);
                    bgReady = true;
                }
            }
        });

        // Track player for playlist
        const trackDiv = document.createElement('div');
        trackDiv.id = 'yt-track-player';
        trackDiv.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden;';
        document.body.appendChild(trackDiv);

        trackYTPlayer = new YT.Player('yt-track-player', {
            videoId: playlist[0].ytId,
            playerVars: {
                autoplay: 0,
                controls: 0,
                disablekb: 1,
                iv_load_policy: 3,
                modestbranding: 1,
                rel: 0
            },
            events: {
                onReady: () => {
                    updatePlayerUI(0);
                    buildPlaylistUI();
                },
                onStateChange: (e) => {
                    if (e.data === YT.PlayerState.ENDED) {
                        const nextIdx = (currentTrackIdx + 1) % playlist.length;
                        selectTrack(nextIdx, true);
                    } else if (e.data === YT.PlayerState.PLAYING) {
                        isTrackPlaying = true;
                        playerDisc.classList.add('playing');
                        playIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`;
                        startProgressUpdate();
                    } else if (e.data === YT.PlayerState.PAUSED) {
                        isTrackPlaying = false;
                        playerDisc.classList.remove('playing');
                        playIcon.innerHTML = `<path d="M8 5v14l11-7z"/>`;
                        stopProgressUpdate();
                    }
                }
            }
        });
    };

    const initYTPlayers = () => {
        // Coba putar background music dengan suara dalam konteks user gesture (click)
        const tryPlay = setInterval(() => {
            if (bgYTPlayer && typeof bgYTPlayer.playVideo === 'function') {
                bgYTPlayer.setVolume(30);
                bgYTPlayer.playVideo();
                musicBtn.classList.add('playing');
                clearInterval(tryPlay);
            }
        }, 200);
    };

    const updatePlayerUI = (idx) => {
        const track = playlist[idx];
        playerTitle.innerText = track.title;
        playerArtist.innerText = track.artist;
        playerCover.src = track.cover;
        progressFill.style.width = '0%';
        timeCurrent.innerText = '0:00';
        timeTotal.innerText = '0:00';

        document.querySelectorAll('.track-item').forEach((item, i) => {
            item.classList.toggle('active', i === idx);
        });
    };

    const buildPlaylistUI = () => {
        playlistList.innerHTML = '';
        playlist.forEach((track, idx) => {
            const li = document.createElement('li');
            li.className = `track-item ${idx === currentTrackIdx ? 'active' : ''}`;
            li.innerHTML = `
                <div class="track-num">${String(idx + 1).padStart(2, '0')}</div>
                <div class="track-item-details">
                    <div class="track-item-title">${track.title}</div>
                    <div class="track-item-artist">${track.artist}</div>
                </div>
                <div class="track-playing-indicator">&#127925; Playing</div>
            `;
            li.addEventListener('click', () => selectTrack(idx, true));
            playlistList.appendChild(li);
        });
    };

    const selectTrack = (idx, autoPlay = false) => {
        currentTrackIdx = idx;
        updatePlayerUI(idx);
        if (trackYTPlayer && trackYTPlayer.loadVideoById) {
            if (autoPlay) {
                trackYTPlayer.loadVideoById(playlist[idx].ytId);
            } else {
                trackYTPlayer.cueVideoById(playlist[idx].ytId);
            }
        }
    };

    const startProgressUpdate = () => {
        stopProgressUpdate();
        trackProgressInterval = setInterval(() => {
            if (trackYTPlayer && trackYTPlayer.getCurrentTime) {
                const cur = trackYTPlayer.getCurrentTime();
                const dur = trackYTPlayer.getDuration();
                if (dur > 0) {
                    progressFill.style.width = `${(cur / dur) * 100}%`;
                    timeCurrent.innerText = formatTime(cur);
                    timeTotal.innerText = formatTime(dur);
                }
            }
        }, 500);
    };

    const stopProgressUpdate = () => {
        if (trackProgressInterval) {
            clearInterval(trackProgressInterval);
            trackProgressInterval = null;
        }
    };

    const toggleBGPlayback = () => {
        if (!bgYTPlayer || !bgYTPlayer.getPlayerState) return;
        const state = bgYTPlayer.getPlayerState();
        if (state === YT.PlayerState.PLAYING) {
            bgYTPlayer.pauseVideo();
            musicBtn.classList.remove('playing');
        } else {
            bgYTPlayer.playVideo();
            musicBtn.classList.add('playing');
        }
    };

    musicBtn.addEventListener('click', toggleBGPlayback);

    btnPlay.addEventListener('click', () => {
        if (!trackYTPlayer || !trackYTPlayer.getPlayerState) return;
        const state = trackYTPlayer.getPlayerState();
        if (state === YT.PlayerState.PLAYING) {
            trackYTPlayer.pauseVideo();
        } else {
            trackYTPlayer.playVideo();
        }
    });

    btnPrev.addEventListener('click', () => {
        const prevIdx = (currentTrackIdx - 1 + playlist.length) % playlist.length;
        selectTrack(prevIdx, isTrackPlaying);
    });

    btnNext.addEventListener('click', () => {
        const nextIdx = (currentTrackIdx + 1) % playlist.length;
        selectTrack(nextIdx, isTrackPlaying);
    });

    progressWrapper.addEventListener('click', (e) => {
        if (!trackYTPlayer || !trackYTPlayer.getDuration) return;
        const dur = trackYTPlayer.getDuration();
        if (dur > 0) {
            const rect = progressWrapper.getBoundingClientRect();
            const pct = (e.clientX - rect.left) / rect.width;
            trackYTPlayer.seekTo(pct * dur, true);
        }
    });

    // ----------------------------------------------------
    // 9. Gratitude Jar Note Randomizer
    // ----------------------------------------------------
    const gratitudeNotes = [
        "Aku bersyukur atas setiap tawa bahagia yang kita bagi bersama.",
        "Terima kasih telah selalu sabar mendengarkan setiap keluh kesah dan ceritaku.",
        "Aku bersyukur karena kamu selalu percaya padaku bahkan di saat aku meragukan diriku sendiri.",
        "Kehangatan senyumanmu adalah tempat terbaik untuk melepas seluruh lelahku.",
        "Terima kasih telah mewarnai hari-hariku yang biasa menjadi sangat istimewa.",
        "Aku bersyukur atas cara luar biasamu mencintaiku dengan penuh kelembutan.",
        "Terima kasih telah menerimaku apa adanya dengan segala ketidaksempurnaanku.",
        "Aku sangat bersyukur atas setiap usaha kecilmu untuk membuat hubungan kita bahagia.",
        "Terima kasih atas pesan-pesan hangat di pagi hari yang membuat hariku selalu bersemangat.",
        "Aku bersyukur memiliki dirimu sebagai kekasih sekaligus sahabat terbaik dalam hidupku."
    ];

    const jarGraphics = document.getElementById('clickable-jar');
    const shakeBtn = document.getElementById('jar-shake-btn');
    const jarCard = document.getElementById('jar-note-card');
    const jarText = document.getElementById('jar-card-text');
    const jarTitle = document.getElementById('jar-card-title');

    const triggerJarNote = () => {
        if (jarGraphics.classList.contains('shaking')) return;

        jarGraphics.classList.add('shaking');
        jarCard.classList.remove('visible');

        setTimeout(() => {
            jarGraphics.classList.remove('shaking');

            const randomIdx = Math.floor(Math.random() * gratitudeNotes.length);
            const chosenNote = gratitudeNotes[randomIdx];

            jarTitle.innerText = `Note For You 💌`;
            jarText.innerText = chosenNote;
            jarCard.classList.add('visible');
        }, 550);
    };

    jarGraphics.addEventListener('click', triggerJarNote);
    shakeBtn.addEventListener('click', triggerJarNote);
});