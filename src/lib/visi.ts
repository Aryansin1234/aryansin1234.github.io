import { createVisi, type VisiStore } from "visi-react";

let shared: VisiStore | null = null;

/** One Visi for the whole site, so the preloader and the chat share the same character and mood. */
export function getVisi() {
  if (!shared) {
    shared = createVisi({
      figure: "visitor",
      restingMood: "calm",
      colours: {
        // mint / violet (Aurora) palette per feeling, listed top of head → bottom of body
        feelings: {
          neutral: ["#dcfaf2", "#5fe0c0", "#0f2a26"],
          calm: ["#e0fbf4", "#6ee6c8", "#10302a"],
          warm: ["#ece6ff", "#a48bff", "#241c46"],
          curious: ["#dcf6f8", "#5fd0e0", "#0f2a30"],
          delighted: ["#efe9ff", "#b29dff", "#2b2050"],
          unsure: ["#dde6e4", "#8aa39e", "#1c2624"],
          startled: ["#e6fff8", "#8ff0d6", "#123630"],
          angry: ["#f6dde8", "#e0609a", "#3d1a2a"],
          deflated: ["#d5dedc", "#7b8f8b", "#1b2321"],
          docile: ["#e6eeec", "#a3c2bb", "#232f2c"],
          disdainful: ["#dddcea", "#8a84b0", "#22202f"],
        },
      },
    });
  }
  return shared;
}
