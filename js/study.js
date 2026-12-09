/*
  study.js
  --------
  Загружает данные об образовательной программе, студенте,
  руководителе и менеджере из data/data.json
  и вставляет их на страницу study.html.

  Как это работает:
  1. fetch скачивает data/data.json
  2. response.json() превращает текст в объект
  3. Берём из объекта program, student, head, manager
  4. Заполняем готовые блоки на странице
*/

document.addEventListener("DOMContentLoaded", function () {

    // Находим блоки, куда будем вставлять данные
    var programBox = document.getElementById("program-content");
    var studentBox = document.getElementById("student-content");
    var headBox = document.getElementById("head-content");
    var managerBox = document.getElementById("manager-content");

    // Если блоков нет — выходим
    if (!programBox || !studentBox || !headBox || !managerBox) {
        return;
    }

    // Скачиваем JSON
    fetch("data/data.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Не удалось загрузить data.json");
            }
            return response.json();
        })
        .then(function (data) {

            // ----- Образовательная программа -----
            programBox.innerHTML =
                "<h3>" + data.program.name + "</h3>" +
                "<p>" + data.program.description + "</p>" +
                "<p style=\"margin-top: 10px;\">Сайт программы: " +
                "<a href=\"" + data.program.url + "\" target=\"_blank\" rel=\"noopener\">" +
                data.program.url +
                "</a></p>";

            // ----- Студент -----
            studentBox.innerHTML =
                "<img src=\"" + data.student.photo + "\" " +
                "alt=\"Фотография " + data.student.name + "\" " +
                "width=\"160\" height=\"160\">" +
                "<div class=\"person-info\">" +
                "<h3>" + data.student.name + "</h3>" +
                "<p>Электронная почта: " +
                "<a href=\"mailto:" + data.student.email + "\">" + data.student.email + "</a></p>" +
                "<p>Контрольная работа 1: " +
                "<a href=\"" + data.student.kr1 + "\" target=\"_blank\" rel=\"noopener\">" +
                data.student.kr1.replace("https://", "") + "</a></p>" +
                "<p>Контрольная работа 2: " +
                "<a href=\"" + data.student.kr2 + "\" target=\"_blank\" rel=\"noopener\">" +
                data.student.kr2.replace("https://", "") + "</a></p>" +
                "</div>";

            // ----- Руководитель -----
            headBox.innerHTML =
                "<img src=\"" + data.head.photo + "\" " +
                "alt=\"Фотография " + data.head.name + "\" " +
                "width=\"160\" height=\"160\">" +
                "<div class=\"person-info\">" +
                "<h3>" + data.head.name + "</h3>" +
                "<p>Электронная почта: " +
                "<a href=\"mailto:" + data.head.email + "\">" + data.head.email + "</a></p>" +
                "<p>Страница на сайте ВШЭ: " +
                "<a href=\"" + data.head.url + "\" target=\"_blank\" rel=\"noopener\">" +
                data.head.url.replace("https://www.", "") + "</a></p>" +
                "</div>";

            // ----- Менеджер -----
            managerBox.innerHTML =
                "<img src=\"" + data.manager.photo + "\" " +
                "alt=\"Фотография " + data.manager.name + "\" " +
                "width=\"160\" height=\"160\">" +
                "<div class=\"person-info\">" +
                "<h3>" + data.manager.name + "</h3>" +
                "<p>Электронная почта: " +
                "<a href=\"mailto:" + data.manager.email + "\">" + data.manager.email + "</a></p>" +
                "<p>Страница на сайте ВШЭ: " +
                "<a href=\"" + data.manager.url + "\" target=\"_blank\" rel=\"noopener\">" +
                data.manager.url.replace("https://www.", "") + "</a></p>" +
                "</div>";
        })
        .catch(function (error) {
            console.error("Ошибка при загрузке JSON:", error);
            programBox.innerHTML =
                "<p>Не удалось загрузить данные из data/data.json. " +
                "На GitHub Pages это работает. Локально нужен Live Server.</p>";
        });
});
