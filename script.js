const models = [
    "https://sketchfab.com/models/f129a95f4fa64f158d10cc13ff61b663/embed",
    "https://sketchfab.com/models/ac2bde8c8a554e989e977f7b7bf81c2c/embed",
    "https://sketchfab.com/models/540dbb52501b4da78dfb86775a83c5ea/embed"
  ];
  
  function loadModel(index) {
    const iframe = document.getElementById("mainIframe");
    iframe.src = models[index];
  }
  