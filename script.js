const message = ` Dear kuya AJ, \nI don’t even know if you’ll ever read this.\nBut if you do… Alam kong marami kang pinagdadaanan, pero despite everything, patuloy ka pa ring lumalaban para kay Dyn. \nProud ako sa'yo, Kuya! Sana huwag mong kalimutang alagaan din ang sarili mo. \nHindi mo kailangang harapin lahat nang mag-isa. We're always rooting for you! \nStay strong, Kuya. You and Dyn deserve a happy and peaceful life.  `;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
