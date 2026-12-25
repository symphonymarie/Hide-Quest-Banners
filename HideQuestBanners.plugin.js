/**
 * @name HideQuestBanners
 * @author SymphonyMarie
 * @description Hides the Quest banners that appear above your username.
 * @version 0.0.1
 */

module.exports = meta => {
  const styleId = "HideQuestBanners-style";

  return {
    start: () => {
      // hide all Quest banners, even if they appear dynamically
      BdApi.DOM.addStyle(styleId, `
        [data-test-id="quest-bar-container"] {
          display: none !important;
        }
      `);
    },
    stop: () => {
      // Remove the injected stylesheet
      BdApi.DOM.removeStyle(styleId);
    }
  };
};
