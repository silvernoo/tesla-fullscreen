document
  .getElementById("fullscreen-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();

    var elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.mozRequestFullScreen) {
      elem.mozRequestFullScreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }

    setTimeout(function () {
      window.location.href =
        "https://v.qq.com/search_redirect.html?url=https://www.1905.com/api/redirec.html?redirect_url=https://gethomepage.dev?www.1905.com";
    }, 300);
  });
