const FRIEND = "Marianne";
const ME = "Che";
const ACCESS_KEY = "49c5c69c-37b3-4b88-b204-8ee7d414ce57";

const $ = (s) => document.querySelector(s);
const all = (s) => document.querySelectorAll(s);
const show = (id) => all(".screen").forEach((s) => (s.hidden = s.id !== id));

all("img[data-fallback]").forEach((img) => {
    const swap = () => img.replaceWith(img.dataset.fallback);
    img.onerror = swap;
    if (img.complete && !img.naturalWidth) swap();
});
all("[data-go]").forEach((b) => (b.onclick = () => show(b.dataset.go)));
const taunts = ["ouch", "misclick?", "please?", "pretty please?", "pretty please with a Cheri on top?"];
let count = 0;
$("#no").onclick = () => {
    $("#taunt").textContent = taunts[count];
    count++;
    $("#yes").style.fontSize = 1 + count * 0.35 + "em";
    $("#no").style.transform = `scale(${1 - count * 0.13})`;
    if (count === taunts.length) $("#no").hidden = true;
};
$("#yes").onclick = () => show("yay");

const now = new Date();
$("#date").min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const chosen = () => new Date(`${$("#date").value}T${$("#time").value}`);
$("#date").oninput = $("#time").oninput = () => {
    $("#when-next").disabled = !(chosen() > new Date());
};
let message = "";
$("#when-next").onclick = async () => {
    const nice = chosen().toLocaleString("en-US", { dateStyle: "full", timeStyle: "short" });
    message = `She said YES! ${nice} victory dance B))`;
    $("#summary").textContent = nice;
    $("#status").textContent = "sending...";
    show("done");
    try {
        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ access_key: ACCESS_KEY, subject: `${FRIEND} said yes!`, message }),
        });
        if (!(await res.json()).success) throw new Error("not sent");
        $("#status").textContent = "sent!";
    } catch {
        $("#status").textContent = "it didn't send:( click button or ss to lmk pls ty";
        $("#backup").hidden = false;
    }
};

$("#backup").onclick = async () => {
    try {
        if (navigator.share) await navigator.share({ text: message });
        else {
            await navigator.clipboard.writeText(message);
            $("#status").textContent = "copied to clipboard!";
        }
    } catch {
        $("#status").textContent = message;
    }
};

$("#ask").inert = true;
$("#more").onclick = () => {
    $("#page1").hidden = true;
    $("#page2").hidden = false;
    $("#close").hidden = false;
};
$("#close").onclick = () => {
    $("#note").hidden = true;
    $("#ask").inert = false;
};