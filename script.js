(() => {
    const modal = document.getElementById("modal");
    const modalTitle = document.getElementById("modalTitle");
    const modalNote = document.getElementById("modalNote");
    const modalBody = document.getElementById("modalBody");
    const statusText = document.getElementById("statusText");
    const resetButton = document.getElementById("resetButton");
    const closeModalButton = document.getElementById("closeModal");
    const cards = document.querySelectorAll(".card");
    const statusDropdown = document.getElementById("statusDropdown");
    const statusSummary = document.getElementById("statusSummary");
    const statusOptions = Array.from(document.querySelectorAll('input[name="status"]'));
    const dateStart = document.getElementById("dateStart");
    const dateEnd = document.getElementById("dateEnd");
    const dateRangeDisplay = document.getElementById("dateRangeDisplay");

    const modalContent = {
        meeting: {
            title: "Деловая встреча",
            note: "Модальное окно адаптируется по ширине, фон страницы размывается, закрытие работает по клику на подложку.",
            blocks: [
                {
                    title: "Цель",
                    text: "Спокойная встреча в центре города с акцентом на удобный график и компактный состав участников."
                },
                {
                    title: "Что показать",
                    list: [
                        "Дата из календаря",
                        "Выбранный город",
                        "Подходящий формат встречи"
                    ]
                }
            ]
        },
        weekend: {
            title: "Выходной маршрут",
            note: "Условный контент меняется в зависимости от карточки, которую открыл пользователь.",
            blocks: [
                {
                    title: "Идея",
                    text: "Легкий маршрут на один день с поздним стартом, несколькими остановками и гибким временем возврата."
                },
                {
                    title: "Пункты",
                    list: [
                        "Городская прогулка",
                        "Короткая экскурсия",
                        "Ужин в конце маршрута"
                    ]
                }
            ]
        },
        team: {
            title: "Командный выезд",
            note: "Пример третьего сценария с тем же модальным окном и другим наполнением.",
            blocks: [
                {
                    title: "Формат",
                    text: "Совместная поездка для команды с бронью на несколько человек и отдельным таймингом."
                },
                {
                    title: "Внутри модалки",
                    list: [
                        "Описание сценария",
                        "Список параметров",
                        "Подтверждение условного контента"
                    ]
                }
            ]
        }
    };

    const renderList = (items) => {
        const list = document.createElement("ul");

        items.forEach((item) => {
            const listItem = document.createElement("li");
            listItem.textContent = item;
            list.appendChild(listItem);
        });

        return list;
    };

    const createPanel = ({ title, text, list }) => {
        const panel = document.createElement("section");
        const heading = document.createElement("strong");

        panel.className = "modal-panel";
        heading.textContent = title;
        panel.append(heading);

        if (text) {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;
            panel.append(paragraph);
        }

        if (list) {
            panel.append(renderList(list));
        }

        return panel;
    };

    const setModalState = (isOpen) => {
        modal.classList.toggle("is-open", isOpen);
        modal.setAttribute("aria-hidden", String(!isOpen));
    };

    const formatDate = (value) => {
        if (!value) {
            return "";
        }

        const [year, month, day] = value.split("-");
        return `${day}.${month}.${year}`;
    };

    const updateRangeDisplay = () => {
        const start = dateStart.value;
        const end = dateEnd.value || start;

        if (start && end && start > end) {
            dateEnd.value = start;
        }

        const displayStart = formatDate(dateStart.value);
        const displayEnd = formatDate(dateEnd.value || dateStart.value);
        dateRangeDisplay.value = displayStart && displayEnd ? `${displayStart} - ${displayEnd}` : "";
        return dateRangeDisplay.value;
    };

    const getSelectedStatus = () => {
        const selected = statusOptions.find(({ checked }) => checked);
        return selected ? selected.value : "Не выбран";
    };

    const updateStatusSummary = () => {
        statusSummary.textContent = getSelectedStatus() === "Не выбран" ? "Выберите статус" : getSelectedStatus();
    };

    const openModal = (type) => {
        const content = modalContent[type];

        if (!content) {
            return;
        }

        modalTitle.textContent = content.title;
        modalNote.textContent = content.note;
        modalBody.replaceChildren(...content.blocks.map(createPanel));

        setModalState(true);
        statusText.textContent = `Открыто модальное окно для сценария: ${content.title}.`;
    };

    const closeModal = () => {
        setModalState(false);
    };

    const resetFilters = () => {
        statusOptions.forEach((option) => {
            option.checked = false;
        });

        dateStart.value = "2026-04-03";
        dateEnd.value = "2026-04-10";
        updateStatusSummary();
        updateRangeDisplay();
        statusText.textContent = "Фильтры сброшены: статус не выбран, диапазон дат возвращен к исходному.";
    };

    statusOptions.forEach((option) => {
        option.addEventListener("change", () => {
            if (option.checked) {
                statusOptions.forEach((item) => {
                    if (item !== option) {
                        item.checked = false;
                    }
                });
            }

            updateStatusSummary();
            statusText.textContent = `Выбран статус: ${getSelectedStatus()}.`;

            if (option.checked) {
                statusDropdown.open = false;
            }
        });
    });

    [dateStart, dateEnd].forEach((input) => {
        input.addEventListener("change", () => {
            statusText.textContent = `Выбран диапазон дат: ${updateRangeDisplay()}.`;
        });
    });

    resetButton.addEventListener("click", resetFilters);

    cards.forEach((card) => {
        card.addEventListener("click", () => {
            openModal(card.dataset.type);
        });
    });

    closeModalButton.addEventListener("click", closeModal);

    modal.addEventListener("click", ({ target }) => {
        if (target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", ({ key }) => {
        if (key === "Escape" && modal.classList.contains("is-open")) {
            closeModal();
        }
    });

    updateStatusSummary();
    updateRangeDisplay();
})();
