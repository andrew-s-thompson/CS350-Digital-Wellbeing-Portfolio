// Optional drafting helper: the site works without JavaScript.
// Shows an approximate word count under the summary and each reflection,
// ignoring TODO lines. Remove this file and its <script> tags before submitting if you like.
document.querySelectorAll("#summary, #team-reflection, .reflection").forEach(function (el) {
  var text = el.innerText.replace(/TODO[^\n]*/g, "");
  var words = (text.match(/[A-Za-z0-9'’-]+/g) || []).length;
  var badge = document.createElement("small");
  badge.style.cssText = "display:block;color:#59636e;margin-top:.5rem";
  badge.textContent = "Draft word count (approx.): " + words;
  el.appendChild(badge);
});
