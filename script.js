let zIndexCounter = 100;

    function openWindow(id) {
      let win = document.getElementById(id + "-window");
      win.style.display = "block";
      win.style.zIndex = ++zIndexCounter;
      showStage(id, 1); 
      lazyLoadMedia(id); 
    }

    function closeWindow(id) {
      const win = document.getElementById(id + "-window");
      if (win) win.style.display = "none";
    }


    function lazyLoadMedia(id) {
        let win = document.getElementById(id + "-window");
      
        win.querySelectorAll("img.lazy-img").forEach(img => {
          if (!img.src) {
            img.src = img.dataset.src;
          }
        });
      
        win.querySelectorAll("video.lazy-video").forEach(video => {
          if (!video.src) {
            const source = document.createElement("source");
            source.src = video.dataset.src;
            source.type = "video/mp4";
            video.appendChild(source);
            video.load();
          }
        });
      }
      
      

    function showStage(id, num) {
      for (let i = 1; i <= 4; i++) {
        const stageId = `${id}-stage-${i}`;
        const stageElement = document.getElementById(stageId);
        const buttonElement = document.querySelector(`#${id}-window .stage-buttons button:nth-child(${i})`);

        if (stageElement) {
          stageElement.classList.remove("active");

          const mediaElements = stageElement.querySelectorAll("audio, video");
          mediaElements.forEach(media => {
            media.pause();
            media.currentTime = 0;
          });
        }

        if (buttonElement) buttonElement.classList.remove("active");
      }

      const newStage = document.getElementById(`${id}-stage-${num}`);
      if (newStage) newStage.classList.add("active");

      const newButton = document.querySelector(`#${id}-window .stage-buttons button:nth-child(${num})`);
      if (newButton) newButton.classList.add("active");
    }
    // ---------- Photo upload for Fragment comments ----------
    const pendingPhotos = {}; // window id -> compressed image (data URL)

    // Add a photo picker + preview under every comment box
    document.querySelectorAll(".window textarea").forEach(textarea => {
      const id = textarea.closest(".window").id.replace("-window", "");
      const wrap = document.createElement("div");
      wrap.className = "photo-upload";
      wrap.innerHTML = `
        <label class="photo-btn">
          <span data-i18n="add_photo">📷 Add a photo</span>
          <input type="file" accept="image/*" hidden>
        </label>
        <div class="photo-preview" style="display:none;">
          <img>
          <button type="button" class="photo-remove" data-i18n="remove_photo">Remove</button>
        </div>`;
      textarea.insertAdjacentElement("afterend", wrap);

      const input = wrap.querySelector("input");
      const preview = wrap.querySelector(".photo-preview");
      input.addEventListener("change", async () => {
        const file = input.files[0];
        if (!file) return;
        pendingPhotos[id] = await compressImage(file);
        preview.querySelector("img").src = pendingPhotos[id];
        preview.style.display = "flex";
      });
      wrap.querySelector(".photo-remove").addEventListener("click", () => clearPhoto(id));
    });

    function clearPhoto(id) {
      delete pendingPhotos[id];
      const wrap = document.querySelector(`#${id}-window .photo-upload`);
      wrap.querySelector("input").value = "";
      wrap.querySelector(".photo-preview").style.display = "none";
      wrap.querySelector(".photo-preview img").removeAttribute("src");
    }

    // Shrink photos so they fit in the browser's small localStorage (~5MB total)
    function compressImage(file, maxSize = 600, quality = 0.7) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL("image/jpeg", quality));
          };
          img.onerror = reject;
          img.src = reader.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    function saveComment(id) {
        const textarea = document.querySelector(`#${id}-window textarea`);
        const comment = textarea.value.trim();
        const image = pendingPhotos[id];
        if (comment || image) {
          const key = `${id.toLowerCase()}-comments`; 
          const existing = JSON.parse(localStorage.getItem(key) || "[]");
          existing.push(image ? { text: comment, image } : comment);
          try {
            localStorage.setItem(key, JSON.stringify(existing));
          } catch (e) {
            alert(t("storage_full"));
            return;
          }
          textarea.value = "";
          clearPhoto(id);
          alert(t("saved_alert"));
        }
      }
      
      
      function openMemoryWall() {
        renderMemoryList();
        const win = document.getElementById("memory-wall-window");
        win.style.display = "block";
        win.style.zIndex = ++zIndexCounter;
      }

      function renderMemoryList() {
        const list = document.getElementById("memoryList");
        list.innerHTML = "";
      
        const allKeys = Object.keys(localStorage).filter(k => k.endsWith("-comments"));
      
        if (allKeys.length === 0) {
          const li = document.createElement("li");
          li.textContent = t("no_memories");
          list.appendChild(li);
        } else {
          allKeys.forEach(key => {
            const title = key.replace("-comments", "");
            const items = JSON.parse(localStorage.getItem(key) || "[]");
            const sectionTitle = document.createElement("li");
            const label = currentLang === "zh" && translations.zh[`win_${title}`] ? translations.zh[`win_${title}`] : title.toUpperCase();
            sectionTitle.innerHTML = `<b>${label}${currentLang === "zh" ? "：" : ":"}</b>`;
            list.appendChild(sectionTitle);
            items.forEach(mem => {
              // Older entries are plain strings; newer ones are { text, image }
              const text = typeof mem === "string" ? mem : mem.text;
              const li = document.createElement("li");
              if (text) li.appendChild(document.createTextNode(`- ${text}`));
              if (mem && mem.image) {
                const img = document.createElement("img");
                img.src = mem.image;
                img.className = "memory-photo";
                li.appendChild(img);
              }
              list.appendChild(li);
            });
          });
        }
      }
      
      
    window.onload = function() {
      document.getElementById("welcome-popup").style.display = "block";
    };

    function closeWelcomePopup() {
      document.getElementById("welcome-popup").style.display = "none";
    }

    let dragTarget = null;
    let offsetX = 0;
    let offsetY = 0;

    const isPhone = window.matchMedia("(max-width: 768px)");

    // Drag windows by their title bar — works with mouse (computer) and finger (phone)
    document.addEventListener("pointerdown", function (e) {
      const bar = e.target.closest(".title-bar");
      if (!bar || e.target.closest("button")) return; // don't drag when tapping X
      dragTarget = bar.closest(".window");
      const rect = dragTarget.getBoundingClientRect();
      // Pin the window where it is now (drop any centering transform) before moving it
      dragTarget.style.setProperty("transform", "none", "important");
      dragTarget.style.setProperty("left", `${rect.left}px`, "important");
      dragTarget.style.setProperty("top", `${rect.top}px`, "important");
      dragTarget.style.zIndex = ++zIndexCounter;
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      try { bar.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });

    document.addEventListener("pointermove", function (e) {
      if (!dragTarget) return;
      // Keep at least part of the title bar on screen so it can always be grabbed again
      const maxLeft = window.innerWidth - 60;
      const maxTop = window.innerHeight - 40;
      const left = Math.min(Math.max(e.clientX - offsetX, 60 - dragTarget.offsetWidth), maxLeft);
      const top = Math.min(Math.max(e.clientY - offsetY, 0), maxTop);
      dragTarget.style.setProperty("left", `${left}px`, "important");
      dragTarget.style.setProperty("top", `${top}px`, "important");
    });

    function stopDrag() {
      dragTarget = null;
    }
    document.addEventListener("pointerup", stopDrag);
    document.addEventListener("pointercancel", stopDrag);

    document.body.classList.add("loading"); 

    window.addEventListener("load", function () {
    document.body.classList.remove("loading"); 
    });

    document.addEventListener("DOMContentLoaded", function() {
      const lazyImgs = document.querySelectorAll('.lazy-img');
      const lazyVideos = document.querySelectorAll('.lazy-video');
    
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.getAttribute('data-src');
            observer.unobserve(img);
          }
        });
      }, { threshold: 0.1 });
    
      lazyImgs.forEach(img => observer.observe(img));
    
  
      lazyVideos.forEach(video => {
        observer.observe(video);
      });
    });
