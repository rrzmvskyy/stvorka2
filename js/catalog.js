/*
  catalog.js
  -----------
  Этот файл загружает данные из data/data.json и выводит их на страницу.

  Как это работает (простыми словами):
  1. fetch("data/data.json") — браузер скачивает файл data.json
  2. response.json() — превращает текст JSON в обычный объект JavaScript
  3. Берём из объекта два массива: stages (этапы) и reviews (отзывы)
  4. Для каждого элемента создаём HTML-карточку
  5. Вставляем карточки на страницу

  Важно:
  - На GitHub Pages этот код работает нормально.
  - Если открывать HTML-файл просто двойным кликом (file://),
    браузер часто блокирует fetch. Тогда данные не загрузятся.
    Для локальной проверки лучше использовать Live Server (VS Code)
    или любой простой локальный сервер.
*/

// Ждём, пока вся HTML-страница загрузится
document.addEventListener("DOMContentLoaded", function () {

    // Находим блоки, куда будем вставлять данные
    var stagesContainer = document.getElementById("stages-list");
    var reviewsContainer = document.getElementById("reviews-list");

    // Если блоков нет на странице — ничего не делаем
    if (!stagesContainer || !reviewsContainer) {
        return;
    }

    // ----- Загружаем JSON-файл -----
    // fetch — встроенная функция браузера, которая скачивает файл по адресу
    fetch("data/data.json")
        .then(function (response) {
            // Проверяем, что файл успешно скачался
            if (!response.ok) {
                throw new Error("Не удалось загрузить data.json. Код: " + response.status);
            }
            // Превращаем ответ в объект JavaScript
            return response.json();
        })
        .then(function (data) {
            // data — это весь объект из JSON-файла
            // data.stages — массив этапов работ
            // data.reviews — массив отзывов

            // ----- Выводим этапы работ -----
            data.stages.forEach(function (stage) {
                var card = document.createElement("div");
                card.className = "card";

                card.innerHTML =
                    "<h3>" + stage.id + ". " + stage.title + "</h3>" +
                    "<p>" + stage.description + "</p>" +
                    "<p class=\"meta\">Срок: " + stage.duration + "</p>";

                stagesContainer.appendChild(card);
            });

            // ----- Выводим отзывы -----
            data.reviews.forEach(function (review) {
                var card = document.createElement("div");
                card.className = "card";

                // Звёздочки рейтинга
                var stars = "";
                for (var i = 0; i < review.rating; i++) {
                    stars += "★";
                }

                card.innerHTML =
                    "<h3>" + review.author + "</h3>" +
                    "<p>" + review.text + "</p>" +
                    "<p class=\"meta\">Оценка: " + stars + " (" + review.rating + "/5)</p>";

                reviewsContainer.appendChild(card);
            });
        })
        .catch(function (error) {
            // Если что-то пошло не так — показываем сообщение
            console.error("Ошибка при загрузке JSON:", error);
            stagesContainer.innerHTML =
                "<p>Не удалось загрузить данные из data/data.json.</p>" +
                "<p>Если открываете файл локально (через file://) — браузер блокирует fetch. " +
                "Залейте сайт на GitHub Pages или используйте Live Server.</p>";
        });
});
