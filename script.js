// Filtro de pesquisa e Pop-up de vídeo
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById("searchInput");
    const wordList = document.getElementById("wordList");
    const videoModal = document.getElementById('video-modal');
    const wordVideo = document.getElementById('word-video');
    const videoTitle = document.getElementById('video-title');
    const closeVideoModalBtn = document.getElementById('close-video-modal');

    // Lógica de filtragem de pesquisa
    searchInput.addEventListener("keyup", function() {
        let filter = searchInput.value.toLowerCase();
        let words = wordList.getElementsByClassName("word-card");

        for (let i = 0; i < words.length; i++) {
            // Busca o texto dentro da tag <p> para a pesquisa
            let title = words[i].getElementsByTagName("p")[0].innerText.toLowerCase();
            words[i].style.display = title.includes(filter) ? "" : "none";
        }
    });

    // Abre o pop-up com o vídeo correspondente ao card clicado
    wordList.addEventListener('click', (e) => {
        const card = e.target.closest('.word-card');
        if (card) {
            const videoSrc = card.getAttribute('data-video-src');
            // Pega o nome da palavra do atributo 'data-word-name'
            const titleText = card.getAttribute('data-word-name');
            const youtubeId = card.getAttribute('data-youtube-id');

            if (videoSrc) {
                openVideoModal(titleText, videoSrc, youtubeId);
            }
        }
    });

    // Fecha o pop-up do vídeo ao clicar no botão de fechar
    closeVideoModalBtn.addEventListener('click', () => {
        videoModal.classList.add('hidden');
        wordVideo.pause();
        wordVideo.currentTime = 0;
    });

    // Fecha o pop-up do vídeo ao clicar fora dele
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            videoModal.classList.add('hidden');
            wordVideo.pause();
            wordVideo.currentTime = 0;
        }
    });

    // Alternância de tema
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;

    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark-theme");
    });

    // Lógica para o pop-up de acessibilidade
    const accessibilityModal = document.getElementById('accessibility-modal');
    const closeAccessibilityBtn = document.getElementById('close-modal');
    const showAccessibilityBtn = document.getElementById('show-modal-btn');
    const introVideo = document.getElementById('intro-video');

    if (showAccessibilityBtn) {
        showAccessibilityBtn.style.display = 'block';
    }

    if (closeAccessibilityBtn) {
        closeAccessibilityBtn.addEventListener('click', () => {
            accessibilityModal.classList.add('hidden');
            if (introVideo) {
                introVideo.pause();
            }
        });
    }

    if (accessibilityModal) {
        accessibilityModal.addEventListener('click', (e) => {
            if (e.target === accessibilityModal) {
                accessibilityModal.classList.add('hidden');
                if (introVideo) {
                    introVideo.pause();
                }
            }
        });
    }

    if (showAccessibilityBtn) {
        showAccessibilityBtn.addEventListener('click', () => {
            if (accessibilityModal) {
                accessibilityModal.classList.remove('hidden');
                if (introVideo) {
                    introVideo.currentTime = 0;
                    introVideo.play();
                }
            }
        });
    }

    function openVideoModal(wordName, videoSrc, youtubeId) {
        const modal = document.getElementById('video-modal');
        const title = document.getElementById('video-title');
        const playerContainer = document.getElementById('video-player-container');
        
        title.textContent = wordName;
        
        // Se tem YouTube ID, usa YouTube; senão usa vídeo local
        if (youtubeId) {
            playerContainer.innerHTML = `
                <iframe 
                    width="100%" 
                    height="315" 
                    src="https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&start=0&end=30" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            `;
        } else {
            playerContainer.innerHTML = `
                <video id="word-video" controls autoplay style="width: 100%; border-radius: 10px;">
                    <source src="${videoSrc}" type="video/mp4">
                    Seu navegador não suporta o elemento de vídeo.
                </video>
            `;
        }
        
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    // Event listener para os cards de palavras
    document.querySelectorAll('.word-card').forEach(card => {
        card.addEventListener('click', function() {
            const wordName = this.dataset.wordName;
            const videoSrc = this.dataset.videoSrc;
            const youtubeId = this.dataset.youtubeId;
            
            openVideoModal(wordName, videoSrc, youtubeId);
        });
    });
});