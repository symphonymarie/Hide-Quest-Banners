/**
 * @name HideQuestBanners
 * @author SymphonyMarie
 * @description Hides the Quest banners that appear above your username.
 * @source https://github.com/symphonymarie/Hide-Quest-Banners
 * @version 0.0.1
 */

module.exports = meta => {
  return {
    start: () => {
    let elements = document.querySelectorAll('[data-test-id=quest-bar-container]');
    for (let element of elements) {
      element.style.display = "none";
    }
    },
    stop: () => {
    let elements = document.querySelectorAll('[data-test-id=quest-bar-container]');
    for (let element of elements) {
      element.style.display = "";
    }
    }
  }
};
