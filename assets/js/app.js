/* Akura — jump to the newest message when a thread page opens, make article
   "back" actions follow browser history, and drive the image lightbox. */
(function () {
  "use strict";

  var thread = document.querySelector("[data-thread]");
  if (thread && thread.getAttribute("data-scroll") === "bottom" && !window.location.hash) {
    var jump = function () {
      thread.scrollTop = thread.scrollHeight;
    };
    jump();
    window.requestAnimationFrame(jump);
    window.addEventListener("load", jump, { once: true });
  }

  document.querySelectorAll("[data-back]").forEach(function (element) {
    element.addEventListener("click", function (event) {
      if (window.history.length > 1) {
        event.preventDefault();
        window.history.back();
      } else {
        var fallback = element.getAttribute("data-back");
        if (fallback) {
          window.location.assign(fallback);
        }
      }
    });
  });

  var dialog = document.getElementById("lightbox");
  if (dialog && typeof dialog.showModal === "function") {
    var image = dialog.querySelector(".lightbox__image");
    var counter = dialog.querySelector(".lightbox__count");
    var prev = dialog.querySelector("[data-lightbox-prev]");
    var next = dialog.querySelector("[data-lightbox-next]");
    var items = [];
    var index = 0;

    var show = function (position) {
      if (!items.length) {
        return;
      }
      index = (position + items.length) % items.length;
      var item = items[index];
      var thumbnail = item.querySelector("img");
      image.src = item.getAttribute("href");
      image.alt = thumbnail ? thumbnail.getAttribute("alt") || "" : "";
      var multiple = items.length > 1;
      prev.hidden = !multiple;
      next.hidden = !multiple;
      counter.textContent = multiple ? index + 1 + " / " + items.length : "";
    };

    /* Images are grouped per message: a gallery is its own group, Markdown
       images share the group of their surrounding content block. */
    var scopeOf = function (trigger) {
      return trigger.closest("[data-lightbox-scope]") || document;
    };

    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-lightbox]");
      if (!trigger) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      items = Array.prototype.slice.call(scopeOf(trigger).querySelectorAll("[data-lightbox]"));
      show(items.indexOf(trigger));
      dialog.showModal();
    });

    prev.addEventListener("click", function () {
      show(index - 1);
    });

    next.addEventListener("click", function () {
      show(index + 1);
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.querySelectorAll("[data-lightbox-close]").forEach(function (button) {
      button.addEventListener("click", function () {
        dialog.close();
      });
    });

    document.addEventListener("keydown", function (event) {
      if (!dialog.open) {
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        show(index + 1);
      }
    });
  }
})();
