
  document.getElementById("btnFactions").addEventListener("click", function () {
    document.getElementById("factions").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("btnGalaxy").addEventListener("click", function () {
    document.getElementById("galaxy").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("btnSupport").addEventListener("click", function () {
    window.location.href = "https://www.youtube.com/watch?v=W9QVQvGSsKI";
  });

  
  let factions = {
    imperium: {
      title: "Империум Человечества",
      img: "Battle.jpg",
      text: "Импéриум Человечества  — простирающаяся на всю Галактику межзвёздная империя человеческой расы. Его сердце, Священная Терра, — колыбель человечества и центр империи бессчётных триллионов душ. Его основатель и правитель (первый и последний) — божественный Император Человечества. Официальным гербом государства является имперский орёл."
    },
    chaos: {
      title: "Хаос",
      img: "chaos.jpg",
      text: "Хаос — психическая энергия, из которой состоит варп-пространство. Чаще всего, «Хаосом» называют всё, связанное с ним, включая его влияние, богов Хаоса, их последователей, а также сам варп. Хаос это почти синоним варпа, эти сущности неразделимы: Хаос — бесконечный океан духовной и эмоциональной энергии, который наполняет варп. Это великая и незамутнённая сила изменений и мощи, и она физически и духовно развращает."
    },
    tau: {
      title: "Империя Тау",
      img: "tau.jpg",
      text: "Тау(Еб**** мэри сью) — молодая, технологически ориентированная раса гуманоидов с Восточной Окраины Галактики, являющаяся доминирующим видом в Империи Тау. Их родная планета, Т'ау, была открыта эксплораторским флотом Адептус Механикус в 789.М35. Записи корабля «Видение Ленда» говорят о том, что в это время тау только-только овладели огнем и начали использовать простейшие орудия и оружие. Империум собрался очистить и колонизировать эту планету, но разразился ужасный варп-шторм, окруживший ее. Он продолжался почти шесть тысяч лет, в результате чего родная планета тау была недоступна для человека."
    },
    necrons: {
      title: "Некроны",
      img: "necrones.jpg",
      text: "Некроны — сущий кошмар, пришедший из иной эпохи. Их древняя империя существовала за миллионы лет до того, как Император из непримиримых человеческих миров выковал целостный Империум. Когда-то это были смертные существа из плоти и крови называвшиеся некронтир, но они давно заменили свои болезненные тела крепкими формами из живого металла во время процесса биопереноса"
    },
    orks: {
      title: "Орки",
      img: "orks.jpg",
      text: "Óрки (также называемые зеленокожими или зеленомордыми) — создания примитивные, но в этом их сила, а не слабость. Более культурно развитые расы Галактики не раз и не два недооценивали зеленокожих — и почти всегда это оборачивалось фатальной ошибкой. То, что другие принимают за тупость, на самом деле — полная сосредоточенность на цели и лишённое всяких предрассудков стремление драться и побеждать снова и снова."
    },
    eldar: {
      title: "Аэльдари",
      img: "eldars.jpg",
      text: "Раньше - почти самая могущественная империя в историй галактики. Причины падения - проебали дыру в пространстве. Буквально проебали..........."
    },
    tyranids: {
      title: "Тираниды",
      img: "tyranids.jpg",
      text: "Живущие в космосе тираниды, как и ряд других чужаков, пробрались во владения человечества подобно заразе, что распространяется по здоровому телу. Перемещаются они громадными армадами исполинских живых существ, каждое из которых, словно транспортный звездолёт, вмещает бессчётное множество менее крупных тварей. Выращивают их в пузырящихся органических кистах, расположенных в репродуктивных полостях судна. Все эти создания рождены лишь для служения единой сущности — кораблю, а тот, в свою очередь, является неотъемлемой зависимой частью флота-улья."
    }
  };

  
  var modal = document.getElementById("modal");
  var modalTitle = document.getElementById("modalTitle");
  var modalImg = document.getElementById("modalImg");
  var modalText = document.getElementById("modalText");

  var cards = document.querySelectorAll(".card");

  cards.forEach(function(card) {
    card.addEventListener("click", function () {
      var key = card.getAttribute("data-faction");
      modalTitle.textContent = factions[key].title;
      modalImg.src = factions[key].img;
      modalText.textContent = factions[key].text;
      modal.classList.add("active");
    });
  });

  document.getElementById("closeModal").addEventListener("click", function () {
    modal.classList.remove("active");
  });

  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });

  
  document.getElementById("footerHome").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" })
  });

  document.getElementById("footerContacts").addEventListener("click", function () {
    document.getElementById("contacts").scrollIntoView({ behavior: "smooth" })
  });

  document.getElementById("footerAbout").addEventListener("click", function () {
    document.getElementById("about").scrollIntoView({ behavior: "smooth" })
  });

  document.getElementById("footerPolicy").addEventListener("click", function () {
    window.location.href = "https://www.youtube.com/watch?v=W9QVQvGSsKI"
  });

