const testTask = {
    id: 0,
    start: "2026-06-01",
    finish: "2026-07-20",
    kerf: 4,
    sheet: {width: 2800, height: 2070, edge: 10, depth: 12, rotated: false},
    scraps: [],
    edgings: [
        {line: 0, thick: 0.4},
        {line: 1, thick: 2}
    ],
    rolls: [{inner: 52, outer: 134, line: 0, thick: 0.4, length: 29940}],
    pieces: [
        {width: 568, height: 80, rotated: true, count: 1, edging: {left: 0, right: 1, up: null, down: null}},
        {width: 384, height: 320, rotated: true, count: 2, edging: {left: null, right: 1, up: 1, down: null}},
        {width: 801, height: 320, rotated: true, count: 6, edging: {left: 0, right: null, up: null, down: null}},
        {width: 802, height: 80, rotated: true, count: 1, edging: {left: 1, right: 0, up: null, down: 1}},
        {width: 600, height: 80, rotated: true, count: 1, edging: {left: null, right: 1, up: 0, down: null}},
        {width: 385, height: 330, rotated: true, count: 1, edging: {left: 0, right: 1, up: 1, down: null}},
        {width: 1030, height: 330, rotated: true, count: 8, edging: {left: 1, right: 0, up: null, down: null}},
        {width: 730, height: 330, rotated: true, count: 2, edging: {left: 0, right: 0, up: 1, down: null}},
        {width: 280, height: 330, rotated: true, count: 2, edging: {left: null, right: 1, up: null, down: 1}}
    ]
};

const defaultTask = {
    title: "",
    kerf: 4,
    sheet: {width: 2800, height: 2070, edge: null, depth: 16},
    scraps: [],
    rolls: [],
    edgings: [{line: 0, thick: 0.4}, {line: 1, thick: 2}],
    pieces: []
};

const translations = {
    ru: {
        mailTo: "Написать нам",
        testTitle: "Мой первый раскрой",
        testMaterial: "Галечный",

        support: "Сказать спасибо",
        appName: "Раскрой",
        createTask: "Создать раскрой",
        material: "Материал",

        mm: "мм",
        m: "м",
        m2: "м²",
        pcs: "шт",

        removeTaskQuestion: "Вы действительно хотите удалить задание?",
        yes: "Да",
        no: "Нет",

        task: "Заказ",
        piecesCount: "Деталей",
        piecesArea: "Площадь деталей",
        scrapsArea: "Площадь листов",
        cutsLength: "Длина реза",

        title: "Название задачи",
        start: "Начало",
        finish: "Завершение",
        kerf: "Ширина реза",

        sheet: "Лист",
        length: "Длина",
        width: "Ширина",
        rotation: "Пов-от",
        edge: "Отступ",
        thickness: "Толщина",

        scraps: "Обрезки",
        scrap: "Обрезок",
        add: "Добавить",
        quantity: "Кол.",

        edgings: "Кромки",
        edging: "Кромка",
        line: "Линия",
        description: "Описание",

        rolls: "Бухты",
        roll: "Бухта",
        innerOuter: "Диаметр внутри и снаружи",
        inner: "Внутри",
        outer: "Снаружи",

        pieces: "Детали",
        piece: "Деталь",
        extra: "Доп.об.",

        deleteTask: "Удалить задание",
        cancel: "Отмена",

        save: "Сохранить",
        delete: "Удалить",
        revert: "Вернуть",
        clear: "Очистить",

        cut: "Собрать раскрой",
        fastCut: "Раскроить",
        slowCut: "Раскроить точнее",
        share: "Поделиться",
        slowCutError: "Не удалось раскроить точнее. Проверьте интернет и попробуйте еще раз",

        noPiecesTip: "Добавьте детали",
        noSheetTip: "Укажите размер листа",

        cutTipDirection: "первый рез у новых деталей — вертикальный или горизонтальный: длинная полоса останется справа или снизу (если выбрана деталь на листе — меняет только у нее)",
        cutTipRotate: "поворачивает выбранную деталь на 90°, если ей разрешен поворот",
        cutTipAuto: "раскладывает оставшиеся детали, не трогая уже размещенные",
        cutTipClear: "убирает все детали с листов и возвращает их в список неразмещенных",

        cutTipNote: "раскрой большого заказа может занять время",

        rollTipEdging: "Кромка",
        rollTipEdgingText: "по ее толщине и диаметрам считается длина ленты в бухте",

        rollTipInner: "Внутренний диаметр",
        rollTipInnerText: "диаметр втулки (картонного сердечника), на которую намотана лента",

        rollTipOuter: "Внешний диаметр",
        rollTipOuterText: "диаметр всей бухты с лентой",

        rollTipNote: "расчет приблизительный — берите ленту с запасом",

        sheetTipRotation: "Поворот",
        sheetTipRotationText: "можно ли поворачивать детали на 90° (важно ли направление волокон), подставляется в новые детали",

        sheetTipEdge: "Отступ",
        sheetTipEdgeText: "сколько срезать с каждого края листа перед раскроем"
    },

    en: {
        mailTo: "Contact us",
        testTitle: "My First Cutting Plan",
        testMaterial: "Pebble",

        support: "Say thanks",
        appName: "Cutting Planner",
        createTask: "Create cutting plan",
        material: "Material",

        mm: "mm",
        m: "m",
        m2: "m²",
        pcs: "pcs",

        removeTaskQuestion: "Are you sure you want to delete this task?",
        yes: "Yes",
        no: "No",

        task: "Order",
        piecesCount: "Parts",
        piecesArea: "Parts area",
        scrapsArea: "Sheet area",
        cutsLength: "Cut length",

        title: "Task name",
        start: "Start",
        finish: "Finish",
        kerf: "Kerf width",

        sheet: "Sheet",
        length: "Length",
        width: "Width",
        rotation: "Rot.",
        edge: "Trim",
        thickness: "Thickness",

        scraps: "Offcuts",
        scrap: "Offcut",
        quantity: "Qty",

        edgings: "Edgings",
        line: "Line",
        description: "Description",

        rolls: "Rolls",
        roll: "Roll",
        edging: "Edging",
        innerOuter: "Inner and outer diameter",
        inner: "Inner",
        outer: "Outer",

        pieces: "Parts",
        piece: "Part",
        extra: "Extra",

        deleteTask: "Delete task",
        cancel: "Cancel",

        noPiecesTip: "Add parts",
        noSheetTip: "Set the sheet size",

        add: "Add",
        save: "Save",
        delete: "Delete",
        revert: "Revert",
        clear: "Clear",

        cut: "Go to layout",
        fastCut: "Create layout",
        slowCut: "Optimize layout",
        share: "Share",
        slowCutError: "Could not optimize the layout. Check your connection and try again",

        cutTipDirection: "first cut for new parts — vertical or horizontal: the long strip stays on the right or below (if a part on a sheet is selected, changes only that part)",
        cutTipRotate: "rotates the selected part by 90° if rotation is allowed",
        cutTipAuto: "places the remaining parts without moving already placed ones",
        cutTipClear: "removes all parts from the sheets and returns them to the unplaced list",
        cutTipNote: "placing a large order may take a while",

        rollTipInner: "Inner diameter",
        rollTipInnerText: "diameter of the core (cardboard tube) the edge band is wound on",
        rollTipOuter: "Outer diameter",
        rollTipOuterText: "diameter of the whole roll",
        rollTipEdging: "Edging",
        rollTipEdgingText: "its thickness and the diameters give the edge band length in the roll",
        rollTipNote: "the estimate is approximate — take some extra edge band",

        sheetTipRotation: "Rotation",
        sheetTipRotationText: "whether parts may be rotated 90° (whether the grain direction matters), used as the default for new parts",

        sheetTipEdge: "Trim",
        sheetTipEdgeText: "how much to trim off each sheet edge before cutting"
    }
};