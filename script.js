const ALGO_URL = "https://d5d313gii5f4ak4h4arg.wnq2w1o5.apigw.yandexcloud.net";

// Язык

let S;

const setLanguage = () => {
    const language = navigator.language?.toLowerCase().startsWith('ru') ? 'ru' : 'en';
    document.documentElement.lang = language;
    S = translations[language];

    document.querySelectorAll('[data-i18n]').forEach(q => q.textContent = S[q.dataset.i18n]);
    document.querySelectorAll('[data-i18n-placeholder]').forEach(q => q.placeholder = S[q.dataset.i18nPlaceholder]);
    document.querySelectorAll('[data-i18n-title]').forEach(q => q.title = S[q.dataset.i18nTitle]);
    document.querySelectorAll('[data-i18n-aria-label]').forEach(q => q.setAttribute('aria-label', S[q.dataset.i18nAriaLabel]));

    testTask.material = S.testMaterial;
    testTask.title = S.testTitle;
}

// Элементы

const htmlElement = document.documentElement;

// 1. Главная страница

const mainPage = document.getElementById("main");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

const createTaskButton = document.getElementById("create-task");
const tasksList = document.getElementById("tasks");

const changeThemeButton = document.getElementById("change-theme");
const moon = changeThemeButton.lastElementChild;
const sun = changeThemeButton.firstElementChild;

// 2. Навигация

const toMainButton = document.getElementById("to-main");
const toSettingIcon = document.getElementById("to-setting");
const toCuttingIcon = document.getElementById("to-cutting");
const noCuttingTip = document.getElementById("no-cutting");

// 3. Настройки задачи раскроя

const settingPage = document.getElementById("setting");

const removeTaskButton = document.getElementById("remove-task");
const yesRemoveTaskButton = document.getElementById("yes-remove-task");
const noRemoveTaskButton = document.getElementById("no-remove-task");
const toRemoveTaskPage = document.getElementById("to-remove-task");

const toCuttingLabel = toCuttingIcon.nextElementSibling;
const toCuttingButton = removeTaskButton.previousElementSibling;

// 3.1 Задача

const taskForm = document.getElementById("task");
const updateTaskButton = document.getElementById("update-task");

const taskTitleInput = document.getElementById("task-title");
const taskMaterialInput = document.getElementById("task-material");
const taskThickInput = document.getElementById("task-thick");
const taskStartInput = document.getElementById("task-start");
const taskFinishInput = document.getElementById("task-finish");
const taskKerfInput = document.getElementById("task-kerf");

// 3.2 Лист

const sheetForm = document.getElementById("sheet");
const updateSheetButton = document.getElementById("update-sheet");

const sheetWidthInput = document.getElementById("sheet-width");
const sheetHeightInput = document.getElementById("sheet-height");
const sheetEdgeInput = document.getElementById("sheet-edge");
const sheetDepthInput = document.getElementById("sheet-depth");
const sheetRotatedInput = document.getElementById("sheet-rotated");

// 3.3 Обрезки

const scrapForm = document.getElementById("scrap");
const scrapsList = document.getElementById("scraps");

const addScrapButton = document.getElementById("add-scrap");
const createScrapButton = document.getElementById("create-scrap");
const deleteScrapButton = document.getElementById("delete-scrap");

const scrapWidthInput = document.getElementById("scrap-width");
const scrapHeightInput = document.getElementById("scrap-height");
const scrapEdgeInput = document.getElementById("scrap-edge");
const scrapCountInput = document.getElementById("scrap-count");

// 3.4 Кромки

const edgingForm = document.getElementById("edging");
const edgingsList = document.getElementById("edgings");

const addEdgingButton = document.getElementById("add-edging");
const createEdgingButton = document.getElementById("create-edging");
const deleteEdgingButton = document.getElementById("delete-edging");

const edgingLineInput = document.getElementById('edging-line');
const edgingTextInput = document.getElementById('edging-text');
const edgingThickInput = document.getElementById('edging-thick');

// 3.5 Рулоны

const rollForm = document.getElementById("roll");
const rollsList = document.getElementById("rolls");

const addRollButton = document.getElementById("add-roll");
const createRollButton = document.getElementById("create-roll");
const deleteRollButton = document.getElementById("delete-roll");

const rollEdgingInput = document.getElementById('roll-edging');
const rollInnerInput = document.getElementById('roll-inner');
const rollOuterInput = document.getElementById('roll-outer');

// 3.5 Детали

const pieceForm = document.getElementById("piece");
const piecesList = document.getElementById("pieces");

const addPieceButton = document.getElementById("add-piece");
const createPieceButton = document.getElementById("create-piece");
const deletePieceButton = document.getElementById("delete-piece");

const pieceWidthInput = document.getElementById('piece-width');
const pieceHeightInput = document.getElementById('piece-height');

const pieceRotatedInput = document.getElementById('piece-rotated');
const pieceCountInput = document.getElementById('piece-count');

const pieceTextInput = document.getElementById('piece-text');
const pieceExtraInput = document.getElementById('piece-extra');

const pieceEdgingInputs = {
    up: document.getElementById('piece-edging-up'),
    down: document.getElementById('piece-edging-down'),
    left: document.getElementById('piece-edging-left'),
    right: document.getElementById('piece-edging-right')
};

// 4. Редактор раскроя

const cuttingPage = document.getElementById("cutting");

const fastCutButton = document.getElementById("fast-cut");
const slowCutButton = document.getElementById("slow-cut");

const clearCuttingButton = document.getElementById("clear-cutting");

const downloadCuttingButton = document.getElementById("download-cutting");
const shareCuttingButton = document.getElementById("share-cutting");

const dropArea = document.getElementById("drop");
const gutter = document.getElementById('gutter');
const takeArea = document.getElementById("take");

// 4.1 Управление

const cutDirectionButton = document.getElementById("cut-direction");
const rotatePieceButton = document.getElementById("rotate-piece");

// 5. Печать

const printPage = document.getElementById('print');

// Константы

// 1. Редактор

const edgingIcons = ['line', 'dash',  'wave'];
const edgingThicks = Array(edgingIcons.length).fill(null);

const toDate = (isoDate) => {
    if (!isoDate) return '';
    const [year, month, day] = isoDate.split("-");
    return `${day}.${month}.${year}`;
}

// Размеры храним целыми и неотрицательными
const toInt = (input) => Math.abs(Math.round(+input.value));

// Отступ должен быть меньше половины листа, иначе он сбрасывается
const toEdge = (edge, width, height) => 2 * edge < Math.min(width, height) ? edge : 0;

const isOn = (inner, outer) => inner.left >= outer.left && inner.top >= outer.top && inner.left + inner.width <= outer.left + outer.width && inner.top + inner.height <= outer.top + outer.height;

const p = (value) => `${(100 * value).toFixed(3)}%`;
const d = (value) => `calc(var(--drop-width) * ${value}px)`;

// 2. HTML

const spriteHtml = (name) => `<use href="sprite.svg#${name}"></use>`;

const iconHtml = (icon, color = "gray") => `<svg class="icon ${color}">${spriteHtml(icon)}</svg>`;
const lineHtml = (line) => {
    const color = line === null ? "gray fade" : "yellow";
    line = line === null ? "line" : edgingIcons[line];
    return `<svg class="line ${color}">${spriteHtml(line)}</svg>`;
}

const valueHtml = (value, unit) => `<span class="unit"><span>${value || 0}</span><span class="fade">${unit}</span></span>`
const numberStr = (number) => number > 10 ? 1 * number.toFixed(1) : 1 * number.toFixed(2);

const x = iconHtml('x');
const v = iconHtml('v');
const o = iconHtml('o');

const oHtml = (i) => `<svg class="icon" onclick="rotatePiece(${i})">${spriteHtml("o")}</svg>`;

// 3. PDF

const A = {
    width: 212, height: 170
}

// Состояние

// 1. Общее

let page = mainPage;

let tasks = [];
let task = null;

// 2. Параметры задачи

let form = null;
let link = null;

let items = null;
let links = null;
let index = null;

let deleted = null;
let created = null;

let edgingLine = null;
let sheetRotated = false;
let pieceRotated = false;
let pieceExtra = false;
let pieceEdging = {left: null, up: null, right: null, down: null};

// 3. Редактор раскроя

let colors = [];
let pieces = [];
let scraps = [];

// 4. Печать

let scalePdf;

// 5. Автоматический раскрой

let line;

const changePage = (p) => {
    if (page === p) return;
    page.classList.add("hidden");
    page = p;
    page.classList.remove("hidden");
}

// 1. Выбор задачи

toMainButton.onclick = () => {
    toSave();
    changePage(mainPage);
    document.title = S.appName;
}

createTaskButton.onclick = () => {
    createTask();
    setTask();
    changePage(settingPage);

    addTask();
};

const toTask = (e) => {
    e.preventDefault();
    changePage(settingPage);
    task = tasks[e.currentTarget.id];
    setTask();
}

// 1.1 Отображение данных

const taskHtml = (q) => `<li id="${q.id}" onclick="toTask(event)">${getTaskTitle(q)}</li>`;

const addTask = () => tasksList.insertAdjacentHTML('beforeend', taskHtml(task));

// 1.2 Получение данных

const loadTasks = () => {
    const t = localStorage.getItem('tasks');
    tasks = t ? JSON.parse(t).filter(Boolean) : [];
    if (!tasks.length) tasks = [testTask];

    tasks.forEach((q, i) => q.id = i);

    tasks.forEach(q => {
        q.scraps = q.scraps.filter(Boolean);
        q.edgings = q.edgings.filter(Boolean);
        q.pieces = q.pieces.filter(Boolean);

        q.kerf = Math.round(q.kerf);
    });
};

const setTasks = () => {
    tasksList.innerHTML = tasks.map(taskHtml).join('\n');
}

// 1.3 Изменение темы

let dark;

const setTheme = () => {
    htmlElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    moon.classList.toggle('hidden', !dark);
    sun.classList.toggle('hidden', dark);
    themeColorMeta.content = getComputedStyle(htmlElement).getPropertyValue('--bg-primary').trim();
}

const loadTheme = () => {
    const q = localStorage.getItem('dark');
    dark = q ? q === 'true' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme();
}

changeThemeButton.onclick = () => {
    dark = !dark;
    setTheme();
    localStorage.setItem('dark', dark);
}

// 2. Настройки задачи раскроя

toSettingIcon.onclick = () => {
    changePage(settingPage);
    saveCut();
}

let deleteButton;
let createButton;
let updateButton;

let addButton;

let clearForm;
let copyToForm;
let focusInput;

let update;
let updateItem;
let toHtml;

// 2.1 Отображение данных

const dateHtml = () => task.start || task.finish ? `<div><span>${toDate(task.start)}</span><span class="fade">${toDate(task.finish)}</span></div>` : '';

const materialHtml = () => `<div><span>${task.material || S.material}</span><span>${valueHtml(task.kerf, S.mm)}</span></div>`;

const toSheetHtml = (
    {width, height, edge, rotated, depth}
) => `<div>${width}${rotated ? o : x}${height}${v}${valueHtml(edge, S.mm)}<span></span>${valueHtml(depth, S.mm)}</div>`;

const toScrapHtml = (
    {width, height, edge, count}
) => `<div>${width}${x}${height}${v}${valueHtml(edge, S.mm)}<span></span>${valueHtml(count, S.pcs)}</div>`;

const textHtml = (text) => `<div class="text">${text || ''}</div>`;
const toEdgingHtml = ({line, thick, text}) => `<div>${lineHtml(line)}${textHtml(text)}${valueHtml(thick, S.mm)}</div>`;

const toRollHtml = (
    {line, inner, outer, length, thick}
) => `<div>${lineHtml(line)}${v}${valueHtml(`${inner} - ${outer}`, S.mm)}<span></span>${valueHtml(numberStr(length / 1000), S.m)}</div>`;

const toPieceHtml = ({width, height, rotated, edging, count, text, extra}) => {
    const {left, up, right, down} = edging;

    const w = `<div class="col"><span>${width}</span>${lineHtml(up)}${lineHtml(down)}</div>`;
    const h = `<div class="col"><span>${height}</span>${lineHtml(left)}${lineHtml(right)}</div>`;
    const e = extra ? iconHtml('save', 'green') : `<span></span>`;

    return `<div>${w}${rotated ? o : x}${h}${textHtml(text)}${e}${valueHtml(count, S.pcs)}</div>`
}

const listHtml = (items, toHtml, toForm) => items.map((q, i) => `<li><button type="button" onclick="toEdit(event, ${i}, ${toForm})">${toHtml(q)}</button></li>`).join('\n');

const clearFields = () => form.querySelectorAll('input,textarea').forEach(q => q.value = '')

// 2.2 Заполнение полей задачи

const getTaskTitle = ({title, material, finish, start}) => title || material || finish || start;

const setTask = () => {
    taskTitleInput.value = task.title;
    document.title = getTaskTitle(task) || S.appName;

    sheetRotated = task.sheet.rotated;

    updateTaskButton.innerHTML = dateHtml() + materialHtml();
    updateSheetButton.innerHTML = toSheetHtml(task.sheet);

    task.scraps = task.scraps.filter(Boolean);
    task.edgings = task.edgings.filter(Boolean);
    task.rolls = task.rolls.filter(Boolean);
    task.pieces = task.pieces.filter(Boolean);

    edgingThicks.fill(null);
    task.edgings.forEach(({line, thick}) => (edgingThicks[line] = thick));

    scrapsList.innerHTML = listHtml(task.scraps, toScrapHtml, 'toScrapForm');
    edgingsList.innerHTML = listHtml(task.edgings, toEdgingHtml, 'toEdgingForm');
    rollsList.innerHTML = listHtml(task.rolls, toRollHtml, 'toRollForm');
    piecesList.innerHTML = listHtml(task.pieces, toPieceHtml, 'toPieceForm');

    copyTaskToForm();
    copySheetToForm();

    canCut();
}

taskTitleInput.onblur = () => {
    task.title = taskTitleInput.value;
    saveTask();
}

const toUpdate = (e, toForm) => {
    e.preventDefault();
    e.stopPropagation();

    toSave();
    toForm();
    sizeFields();

    updateButton.classList.add('hidden');
    form.classList.remove('hidden');
    focusInput.focus();
}

// 2.3 Обновление задачи

const copyTaskToForm = () => {
    taskStartInput.value = task.start || '';
    taskFinishInput.value = task.finish || '';
    taskMaterialInput.value = task.material || '';
    taskKerfInput.value = task.kerf == null ? '' : task.kerf;
}

const updateTask = () => {
    task.start = taskStartInput.value;
    task.finish = taskFinishInput.value;
    task.material = taskMaterialInput.value;

    const kerf = toInt(taskKerfInput);
    if (kerf !== task.kerf) delete task.cut;
    task.kerf = kerf;

    updateTaskButton.innerHTML = dateHtml() + materialHtml();
}

updateTaskButton.onclick = (e) => toUpdate(e, toTaskForm);

const toTaskForm = () => {
    update = updateTask;
    updateButton = updateTaskButton;
    form = taskForm;
    focusInput = taskMaterialInput;
}

// 2.3 Изменение размера

let sizeFields = () => {
};

if (!CSS.supports('field-sizing', 'content')) {
    const sizeField = (q) => q.style.maxWidth = (q.value.length || q.placeholder.length) + "ch";
    document.querySelectorAll('input[type="number"]').forEach(q => q.addEventListener('input', () => sizeField(q)));
    sizeFields = () => form.querySelectorAll('input[type="number"]').forEach(sizeField);
    taskTitleInput.style.width = '100%';
    taskStartInput.style.margin = 0;
    taskFinishInput.style.margin = 0;
}

// 2.3 Обновление листа

const copySheetToForm = () => {
    sheetWidthInput.value = task.sheet.width;
    sheetHeightInput.value = task.sheet.height;
    sheetEdgeInput.value = task.sheet.edge;
    sheetDepthInput.value = task.sheet.depth || '';
    sheetRotatedInput.innerHTML = sheetRotated ? o : x;
}

sheetRotatedInput.onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    keepKeyboard(sheetHeightInput);
    sheetRotated = !sheetRotated;
    sheetRotatedInput.innerHTML = sheetRotated ? o : x;
}

const updateSheet = () => {
    const width = toInt(sheetWidthInput);
    const height = toInt(sheetHeightInput);

    task.sheet = {
        width,
        height,
        edge: toEdge(toInt(sheetEdgeInput), width, height),
        depth: Math.abs(+sheetDepthInput.value),
        rotated: sheetRotated
    }
    updateSheetButton.innerHTML = toSheetHtml(task.sheet);
}

taskForm.onclick = sheetForm.onclick = (e) => e.stopPropagation();
updateSheetButton.onclick = (e) => toUpdate(e, toSheetForm);

const toSheetForm = () => {
    update = updateSheet;
    updateButton = updateSheetButton;
    form = sheetForm;
    focusInput = sheetWidthInput;
}

// 2.3 Добавление и обновление обрезка

const copyScrapToForm = ({width, height, edge, count}) => {
    scrapWidthInput.value = width;
    scrapHeightInput.value = height;
    scrapEdgeInput.value = edge;
    scrapCountInput.value = count;
}

const updateScrapItem = () => {
    const width = toInt(scrapWidthInput);
    const height = toInt(scrapHeightInput);
    const count = toInt(scrapCountInput) || 1;
    const edge = toEdge(toInt(scrapEdgeInput), width, height);

    items[index] = !width || !height ? null : {width, height, edge, count};
}

const toScrapForm = () => {
    form = scrapForm;
    deleteButton = deleteScrapButton;
    createButton = createScrapButton;
    addButton = addScrapButton;
    copyToForm = copyScrapToForm;
    focusInput = scrapWidthInput;
    updateItem = updateScrapItem;
    clearForm = clearScrapForm;
    toHtml = toScrapHtml;
    links = scrapsList;
    items = task.scraps;
}

// 2.4 Добавление и обновление кромки

const copyEdgingToForm = ({line, thick, text}) => {
    edgingLine = line;
    edgingLineInput.innerHTML = lineHtml(line);

    edgingThickInput.value = thick;
    edgingTextInput.value = text || '';

    edgingThicks[line] = null;
}

const toEdgingForm = () => {
    form = edgingForm;
    deleteButton = deleteEdgingButton;
    createButton = createEdgingButton;
    copyToForm = copyEdgingToForm;
    focusInput = edgingThickInput;
    updateItem = updateEdgingItem;
    clearForm = clearEdgingForm;
    toHtml = toEdgingHtml;
    links = edgingsList;
    items = task.edgings;
}

const updateEdgingItem = () => {
    if (edgingLine == null) return;

    if (edgingThickInput.value) {
        edgingThicks[edgingLine] = Math.abs(+edgingThickInput.value);

        items[index] = {
            thick: edgingThicks[edgingLine], line: edgingLine, text: edgingTextInput.value
        };

    } else {
        edgingThicks[edgingLine] = null;
        items[index] = null;
    }
    updateRolls();

}

const updateRolls = () => {
    task.rolls.forEach((q, i) => {
        if (!q) return;

        const thick = edgingThicks[q.line];
        if (thick) {
            q.length = getRollLength(q.inner, q.outer, thick);
            rollsList.children[i].firstChild.innerHTML = toRollHtml(q);
        } else {
            task.rolls[i] = null;
            rollsList.children[i].classList.add('hidden');
        }
    });
}

// 2.4 Добавление и обновление рулона

const toRollForm = () => {
    form = rollForm;
    deleteButton = deleteRollButton;
    createButton = createRollButton;
    copyToForm = copyRollToForm;
    focusInput = rollInnerInput;
    updateItem = updateRollItem;
    clearForm = clearRollForm;
    toHtml = toRollHtml;
    links = rollsList;
    items = task.rolls;
}

const copyRollToForm = ({line, inner, outer}) => {
    edgingLine = line;
    rollEdgingInput.innerHTML = lineHtml(line);

    rollInnerInput.value = inner;
    rollOuterInput.value = outer;
}

const updateRollItem = () => {
    let inner = Math.abs(+rollInnerInput.value);
    let outer = Math.abs(+rollOuterInput.value);
    if (inner > outer) [outer, inner] = [inner, outer];

    const thick = edgingThicks[edgingLine];

    items[index] = !inner || !outer || !thick ? null : {
        inner, outer, line: edgingLine, length: getRollLength(inner, outer, thick)
    };
}

// 2.5 Добавление и обновление детали

const copyPieceToForm = ({width, height, rotated, count, edging, text, extra}) => {
    pieceWidthInput.value = width;
    pieceHeightInput.value = height;

    pieceRotated = rotated;
    pieceRotatedInput.innerHTML = pieceRotated ? o : x;

    pieceExtra = extra;
    pieceExtraInput.innerHTML = iconHtml(pieceExtra ? 'save' : 'cancel');
    pieceTextInput.value = text || '';

    pieceCountInput.value = count;

    setPieceEdging({...edging}); // копия: правка кромок не должна менять деталь до сохранения
}

const setPieceEdging = (edging) => {
    pieceEdging = edging;
    for (const k in pieceEdgingInputs) pieceEdgingInputs[k].innerHTML = lineHtml(edging[k]);
}

const toPieceForm = () => {
    form = pieceForm;
    deleteButton = deletePieceButton;
    createButton = createPieceButton;
    copyToForm = copyPieceToForm;
    focusInput = pieceWidthInput;
    updateItem = updatePieceItem;
    clearForm = clearPieceForm;
    toHtml = toPieceHtml;
    links = piecesList;
    items = task.pieces;
}

// Деталь помещается на лист с учетом отступа и разрешенного поворота
const fitSheet = (width, height, rotated) => {
    const w = task.sheet.width - 2 * task.sheet.edge;
    const h = task.sheet.height - 2 * task.sheet.edge;
    return (width <= w && height <= h) || (rotated && height <= w && width <= h);
}

const updatePieceItem = () => {
    const width = toInt(pieceWidthInput);
    const height = toInt(pieceHeightInput);
    const count = toInt(pieceCountInput) || 1;

    if (!fitSheet(width, height, pieceRotated)) return;

    items[index] = !width || !height ? null : {
        width, height, count, rotated: pieceRotated, edging: pieceEdging, text: pieceTextInput.value, extra: pieceExtra
    };
}

// 2.8 Навигация по форме

const updateLink = () => {
    if (items[index]) {
        links.children[index].firstChild.innerHTML = toHtml(items[index]);
        links.children[index].classList.remove('hidden');
    }
}

const createItem = () => {
    index = items.length;
    items.push(null);
}

const createLink = (i, f) => {
    link = document.createElement('LI');
    link.classList.add('hidden');
    link.innerHTML = `<button type="button"></button>`
    link.firstElementChild.onclick = (e) => toEdit(e, i, f);
}

const toCancel = () => {
    form.remove();
    form = null;
}

const toSave = () => {
    if (!form) return;
    if (form === taskForm || form === sheetForm) {
        update();
        updateButton.classList.remove('hidden');
        form.classList.add('hidden');
    } else {
        createButton.classList.remove('hidden');
        updateItem();
        updateLink();
        form.remove();
    }
    saveTask();
    canCut();

    form = null;
}

const toDelete = (e) => {
    if (created) {
        toCancel();
        return;
    }
    e.preventDefault();
    e.stopPropagation();

    deleted = !deleted;

    if (deleted) {
        clearFields();
        clearForm();
        deleteButton.innerText = S.revert;
    } else {
        copyToForm(items[index]);
        deleteButton.innerText = S.delete;
    }
    sizeFields();
}

const toEdit = (e, i, f) => {
    e.stopPropagation();
    toSave();

    created = deleted = false;
    f();
    deleteButton.classList.remove('hidden');
    deleteButton.innerText = S.delete;

    link = links.children[i];
    index = i;

    copyToForm(items[i]);
    sizeFields();

    link.after(form);
    link.classList.add('hidden');
}

const toCreate = (e, toForm) => {
    e.preventDefault();
    e.stopPropagation();

    toSave();
    toForm();

    created = true;
    deleteButton.classList.add('hidden');

    clearForm();
    clearFields();
    sizeFields();

    createItem();
    createLink(index, toForm);

    links.append(link);
    links.append(form);

    focusInput.focus();

    form.scrollIntoView({
        behavior: 'smooth', block: 'nearest'
    });
}

// 2.9 Кнопки создания

createScrapButton.onclick = addScrapButton.onclick = (e) => toCreate(e, toScrapForm);
createEdgingButton.onclick = addEdgingButton.onclick = (e) => edgingThicks.every(Boolean) || toCreate(e, toEdgingForm);
createRollButton.onclick = addRollButton.onclick = (e) => toCreate(e, toRollForm);
createPieceButton.onclick = addPieceButton.onclick = (e) => toCreate(e, toPieceForm);

settingPage.addEventListener('click', function (e) {
    e.stopPropagation();
    e.preventDefault();
    if (e.target.tagName === 'SPAN') toSave();
});

settingPage.addEventListener('keydown', function (e) {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') toSave();
});

// 2.9 Клик по инпуту

let lastTapTime = 0;
let tapStart;

function handleDoubleClick(e) {
    const t = e.target.tagName;
    if (t !== 'INPUT' && t !== 'TEXTAREA') return;
    e.preventDefault();
    e.target.select();
}

function handleTouchStart(e) {
    const touch = e.touches[0];
    if (touch) tapStart = {x: touch.clientX, y: touch.clientY};
}

function handleTouchEnd(e) {
    if (!tapStart) return;

    const tag = e.target.tagName;
    if (tag !== 'INPUT' && tag !== 'TEXTAREA') return;

    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = Math.abs(touch.clientX - tapStart.x);
    const dy = Math.abs(touch.clientY - tapStart.y);
    if (dx > 10 || dy > 10) return;

    const now = Date.now();
    if (now - lastTapTime < 300 && now - lastTapTime > 0) {
        e.preventDefault();
        e.target.select();
    }
    lastTapTime = now;
}

document.addEventListener('dblclick', handleDoubleClick);
document.addEventListener('touchstart', handleTouchStart, {passive: true});
document.addEventListener('touchend', handleTouchEnd, {passive: false});

// 2.10 Отправка и получение данных

const saveTask = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    const title = getTaskTitle(task);
    if (title !== document.title) {
        document.getElementById(task.id).innerText = document.title = title;
    }
}

const removeTask = () => {
    document.getElementById(task.id).remove();
    document.title = S.appName;
    changePage(mainPage);
    tasks[task.id] = null;
    localStorage.setItem('tasks', JSON.stringify(tasks));
    task = form = null;
}

const createTask = () => {
    task = structuredClone(defaultTask);
    task.id = tasks.length
    task.start = new Date().toISOString().slice(0, 10);
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// 2.10 Изменения настроек

// Нажатие на переключатель не закрывает открытую клавиатуру
const keepKeyboard = (input) => isKeyboardOpen() && input.focus({preventScroll: true});

const isKeyboardOpen = () => window.innerHeight - window.visualViewport.height > 100;

rollEdgingInput.onclick = (e) => {
    e.preventDefault();
    keepKeyboard(rollInnerInput);
    edgingLine = getNextLine(true);
    rollEdgingInput.innerHTML = lineHtml(edgingLine);
}

edgingLineInput.onclick = (e) => {
    e.preventDefault();
    keepKeyboard(edgingThickInput);
    edgingLine = getNextLine(false);
    edgingLineInput.innerHTML = lineHtml(edgingLine);
}

for (const [k, q] of Object.entries(pieceEdgingInputs)) {
    q.onclick = (e) => {
        e.preventDefault();
        keepKeyboard(k === 'up' || k === 'down' ? pieceWidthInput : pieceHeightInput);
        pieceEdging[k] = getNextEdgingLine(pieceEdging[k]);
        q.innerHTML = lineHtml(pieceEdging[k]);
    }
}

pieceRotatedInput.onclick = (e) => {
    e.preventDefault();
    keepKeyboard(pieceHeightInput);
    pieceRotated = !pieceRotated;
    pieceRotatedInput.innerHTML = pieceRotated ? o : x;
}

pieceExtraInput.onclick = (e) => {
    e.preventDefault();
    keepKeyboard(pieceCountInput);
    pieceExtra = !pieceExtra;
    pieceExtraInput.innerHTML = iconHtml(pieceExtra ? 'save' : 'cancel');
}

// 2.11 Работа с кромками

const getNextLine = (used) => {
    let i = (edgingLine + 1) % edgingIcons.length;
    let n = 0;
    while (used === (edgingThicks[i] == null)) {
        i = (i + 1) % edgingIcons.length;
        n++;
        if (n === edgingIcons.length) return null;
    }
    return i;
}

const getNextEdgingLine = (line) => {
    let i = line == null ? 0 : line + 1;
    while (i < edgingIcons.length && edgingThicks[i] == null) i++;
    return i < edgingIcons.length ? i : null;
}

// 2.11 Очистка форм

const clearEdgingForm = () => {
    edgingLine = getNextLine(false);
    edgingLineInput.innerHTML = lineHtml(edgingLine);
}

const clearRollForm = () => {
    edgingLine = getNextLine(true);
    rollEdgingInput.innerHTML = lineHtml(edgingLine);
}
const clearScrapForm = () => {
    scrapEdgeInput.value = task.sheet.edge || '';
}

const clearPieceForm = () => {
    pieceRotated = sheetRotated;
    pieceExtra = false;
    pieceRotatedInput.innerHTML = pieceRotated ? o : x;
    pieceExtraInput.innerHTML = iconHtml('cancel');
    setPieceEdging({left: null, up: null, right: null, down: null});
}

// 3. Редактор раскроя

// 3.1 Константы

const minDrag = 5;

// 3.2 Состояние

let down = null;
let move = null;

let take = null;
let drag = null;
let drop = null;
let zone = null;

let selected = null;
let cutDirection = true;

let zones = [];
let takes = [];

// 3.3. Отображение деталей

const observer = new ResizeObserver(() => {
    if (page === cuttingPage) {
        const width = dropArea.querySelector('.area').getBoundingClientRect().width - 20;
        htmlElement.style.setProperty('--drop-width', width.toString());
    }
});

observer.observe(dropArea);

// 3.3. Отображение деталей

const widthHeightHtml = (width, height, rotated, i) => `${width}${rotated ? oHtml(i) : x}${height}`

const getColors = n => [...Array(n)].map((_, i) => `hsl(${i / n * 360}, var(--saturation), var(--lightness))`);

const takeHtml = ({width, height, rotated, count}, i) => `<div class="take">
    ${valueHtml(count, S.pcs)}
    <div class="piece" style="width: ${d(width / task.width)}; aspect-ratio: ${width} / ${height}; background-color: ${colors[i]}" data-i="${i}"></div>
    <button class="sizes">${widthHeightHtml(width, height, rotated, i)}</button>
</div>`;

const onTakeUp = (e, i) => {
    e.preventDefault();
    if (!down) return;
    take = takes[i];
    toSelect(take);
}

const onTakeDown = (e) => {
    e.currentTarget.releasePointerCapture(e.pointerId);
    onPointerDown(e, dragTake);
}

const setTakes = () => {
    takes = pieces.map(({width, height, rotated, count}) => ({width, height, rotated, count}));
    takeArea.innerHTML = takes.map(takeHtml).join('');

    takeArea.childNodes.forEach((q, i) => {
        q = takes[i].html = q.children[1];
        q.onpointerup = q.onpointercancel = (e) => onTakeUp(e, i);
        q.onpointerdown = onTakeDown;
    });
}

// 3.4 Отображение мест вставки

const createZone = (zone, i) => {
    const area = document.createElement('DIV');
    area.classList.add("area");

    const title = document.createElement('H4');
    title.style.width = p(zone.width / task.width);
    title.innerHTML = widthHeightHtml(zone.width, zone.height);
    area.appendChild(title);

    // очистить можно только лист, обрезки отображаются всегда
    if (zone.i < 0) {
        title.insertAdjacentHTML('beforeend', `<button>${S.clear}</button>`);
        title.lastElementChild.onclick = () => clearZone(zone);
    }

    const q = zone.html = document.createElement('DIV');
    q.classList.add('zone');
    q.dataset.i = i;
    q.style.width = p(zone.width / task.width);
    q.style.aspectRatio = `${zone.width} / ${zone.height}`;
    area.appendChild(q);

    slowCutButton.before(area);
}

// Очистка листа: детали возвращаются в список, а пустой лист убирается
const clearZone = (z) => {
    toSelect(null);
    z.drags.forEach(q => q.html && incTakeCount(takes[q.take]));
    z.drags = [];
    syncSheets();
}

const createDrop = (drop) => {
    const q = drop.html = document.createElement('DIV');
    q.classList.add('drop');

    q.dataset.i = zone.drops.length.toString();
    zone.drops.push(drop);

    q.style.left = p(drop.left / zone.width);
    q.style.top = p(drop.top / zone.height);

    q.style.width = p(drop.width / zone.width);
    q.style.height = p(drop.height / zone.height);

    q.onpointerup = q.onpointercancel = dropDrag;

    if (drop.busy === false) zone.html.appendChild(q);
    q.innerHTML = sizeHtml(drop.width, drop.height, drop.width * scaleHtml, drop.height * scaleHtml);
}

// Деталь из сохраненного или автоматического раскроя
const createDrag = (drag) => {
    const q = drag.html = document.createElement('DIV');
    setTake(drag);

    q.style.zIndex = '9999';
    q.style.aspectRatio = `${drag.width} / ${drag.height}`;
    q.style.backgroundColor = colors[drag.take];
    placeDrag(drag);
}

// Ставит деталь в текущую зону на ее место
const placeDrag = (drag) => {
    const q = drag.html;
    Object.assign(q.style, {
        position: 'absolute', cursor: 'grab', pointerEvents: 'auto', touchAction: 'none',
        left: p(drag.left / zone.width), top: p(drag.top / zone.height), width: p(drag.width / zone.width)
    });
    q.onpointerdown = (e) => onPointerDown(e, dragDrop);
    q.onpointerup = q.onpointercancel = onDragClick;

    q.dataset.i = zone.drags.length;
    zone.drags.push(drag);
    zone.html.appendChild(q);
}

// 3.5 Оценка количества зон

const dropJson = (width, height, edge) => ({
    left: edge, top: edge, width: width - 2 * edge, height: height - 2 * edge, busy: false
});

// i — номер обрезка, у листа -1
const zoneJson = ({width, height, edge, i = -1}) => ({
    width, height, edge: edge || 0, i, drops: [dropJson(width, height, edge || 0)], drags: []
});

// Как и в автораскрое, к листу и деталям прибавляем по пропилу: n деталей с n-1 резами помещаются, если n·(w+k) ≤ W+k
const padded = ({width, height, edge}) => ({
    width: width - 2 * (edge || 0) + task.kerf, height: height - 2 * (edge || 0) + task.kerf
});

// scraps уже развернуты по количеству (toScraps): один элемент — один обрезок
const getDrops = () => scraps.map(padded).sort((a, b) => b.width + b.height - a.width - a.height);

const getTakes = () => {
    const dst = pieces.map(({width, height, rotated, count}) => ({
        width: width + task.kerf, height: height + task.kerf, rotated, count
    }));
    return dst.sort((a, b) => b.width + b.height - a.width - a.height || a.rotated - b.rotated)
}

const getZones = () => {
    const dst = scraps.map(zoneJson);

    const drops = getDrops();
    const takes = getTakes();
    const sheet = padded(task.sheet);

    takes.forEach(({width, height, rotated, count}) => {
        const match = (q) => (width <= q.width && height <= q.height) || (rotated && height <= q.width && width <= q.height);

        for (let i = 0; i < count; i++) {
            let drop = drops.find(match);

            if (!drop) {
                if (!match(sheet)) break;
                dst.push(zoneJson(task.sheet));

                drop = {...sheet};
                drops.push(drop);
            }
            const [w, h] = width <= drop.width && height <= drop.height ? [width, height] : [height, width];

            drop.width -= w;
            drop.height -= h;

            if (drop.width >= drop.height) {
                if (drop.height > task.kerf) {
                    drops.push({width: w, height: drop.height})
                }
                drop.height += h;
            } else {
                if (drop.width > task.kerf) {
                    drops.push({width: drop.width, height: h})
                }
                drop.width += w;
            }
        }
    });

    return dst;
}

let scaleHtml;

const setZones = () => {
    zones = getZones();

    dropArea.replaceChildren(shareCuttingButton, slowCutButton);
    zones.forEach(createZone);
    scaleHtml = getScaleHtml();

    for (zone of zones) createDrop(zone.drops.pop());
}

const addSheet = () => {
    const z = zone; // текущая зона нужна выбранной детали

    zone = zoneJson(task.sheet);
    createZone(zone, zones.push(zone) - 1);
    createDrop(zone.drops.pop());

    zone = z;
}

// Внизу всегда один пустой лист, остальные пустые листы убираем. Обрезки не трогаем
const syncSheets = () => {
    if (!task.sheet.width || !task.sheet.height) return;

    const isEmpty = (q) => q.i < 0 && !q.drags.some(d => d.html);
    const last = zones.at(-1);

    zones.filter(q => q !== last && isEmpty(q)).forEach(q => {
        q.html.parentElement.remove();
        zones.splice(zones.indexOf(q), 1);
    });
    zones.forEach((q, i) => q.html.dataset.i = i);

    if (!last || !isEmpty(last)) addSheet();
}

// 3.6 Отображение страницы

const setTaskSize = () => {
    task.width = task.sheet.width;
    task.height = task.sheet.height;
    task.scraps.filter(Boolean).forEach(({width, height}) => {
        if (width > task.width) task.width = width;
        if (height > task.height) task.height = height;
    });
}

const toScraps = () => task.scraps.flatMap((q, i) => q ? Array(q.count).fill({...q, i}) : []);

const clearCutting = () => {
    toSelect(null);
    setTaskSize();

    pieces = task.pieces.filter(Boolean);
    colors = getColors(pieces.length);
    scraps = toScraps();

    setTakes();
    setZones();
}

const cutOverlayScreen = document.getElementById('cut-overlay');
cutOverlayScreen.onclick = (e) => {
    e.stopPropagation();
    e.preventDefault();
}

const overlayCut = (cut) => {
    cutOverlayScreen.style.display = 'flex';

    // спиннер висит, пока раскрой не закончится, в том числе ответ сервера
    requestAnimationFrame(() => {
        requestAnimationFrame(async () => {
            await cut(dropsRect(), takesRect());
            cuttingPage.style.gridTemplateRows = '1fr 6px auto';
            cutOverlayScreen.style.display = 'none';
        });
    });
}

let cuttable;

const canCut = () => {
    const hasPieces = task.pieces.some(Boolean);
    const hasSheet = task.scraps.some(Boolean) || (task.sheet.width && task.sheet.height);

    cuttable = Boolean(hasPieces && hasSheet);
    noCuttingTip.innerText = hasPieces ? S.noSheetTip : S.noPiecesTip;
    noCuttingTip.classList.toggle('hidden', cuttable);
    toCuttingLabel.classList.toggle('hidden', !cuttable);
    toCuttingButton.classList.toggle('hidden', !cuttable);
}

toCuttingIcon.onclick = toCuttingLabel.onclick = toCuttingButton.onclick = () => {
    toSave();

    if (cuttable) {
        clearCutting();
        changePage(cuttingPage);
        loadCut() || overlayCut(autoCut);
    } else {
        toCuttingIcon.firstElementChild.classList.remove('yellow');
        setTimeout(() => toCuttingIcon.firstElementChild.classList.add('yellow'), 3000);
    }
}

// 3.7 Начало перетаскивания

const startMove = (x, y, left, top) => {
    move = {x, y, dx: left - x, dy: top - y};

    window.addEventListener('pointermove', toDrag);
    window.addEventListener('pointerup', stopDrag);
    window.addEventListener('pointercancel', stopDrag);
}

const endMove = () => {
    move = null;

    window.removeEventListener('pointermove', toDrag);
    window.removeEventListener('pointerup', stopDrag);
    window.removeEventListener('pointercancel', stopDrag);
}

const stopDrag = (e) => {
    if (!move) return;
    e.preventDefault();
    endMove();
    cancelDrag();
}

// Деталь поднимается с места t и следует за указателем
const liftDrag = (x, y, t) => {
    const {left, top, width} = t.getBoundingClientRect();
    Object.assign(drag.html.style, {
        position: 'fixed', cursor: 'grabbing', pointerEvents: 'none', touchAction: 'none',
        left: left + 'px', top: top + 'px', width: width + 'px'
    });
    cuttingPage.appendChild(drag.html);
    startMove(x, y, left, top);
}

// Из списка
const dragTake = (x, y, t) => {
    const i = +t.dataset.i;
    take = takes[i];

    const q = document.createElement('DIV');
    q.style.aspectRatio = `${take.width} / ${take.height}`;
    q.style.backgroundColor = colors[i];

    drag = {take: i, html: q, width: take.width, height: take.height, rotated: take.rotated, cutDirection};
    liftDrag(x, y, t); // до уменьшения счетчика: последняя деталь скрывается из списка
    decTakeCount(take);
    toSelect(drag);
}

// С листа
const dragDrop = (x, y, t) => {
    zone = zones[t.parentElement.dataset.i];
    drag = zone.drags[t.dataset.i];
    take = takes[drag.take];
    drop = zone.drops[drag.drop];

    clearDrop();
    liftDrag(x, y, t);
}

const toDrag = (e) => {
    if (!move) return;
    e.preventDefault();

    move.x = e.clientX;
    move.y = e.clientY;

    drag.html.style.left = move.x + move.dx + 'px';
    drag.html.style.top = move.y + move.dy + 'px';
}

// 3.7 Отображение размеров

const getScaleHtml = () => Math.min(700, window.innerWidth) / task.width;

const widthHtml = (width, w, h, fontSize) => {
    fontSize = Math.min(fontSize, w / width.toString().length, (h - 2) / 1.2);
    return fontSize > 8 ? `<div class="width" style="font-size: ${fontSize}px">${width}</div>` : '';
}

const heightHtml = (height, h, w, fontSize) => {
    fontSize = Math.min(fontSize, h / height.toString().length, (w - 2) / 1.2);
    return fontSize > 8 ? `<div class="height" style="font-size: ${fontSize}px">${height}</div>` : '';
}

const sizeHtml = (width, height, w, h) => {
    const fontSize = Math.min(16, (w + h - 4) / (width.toString().length + height.toString().length + 2));
    return widthHtml(width, w, h, fontSize) + heightHtml(height, h, w, fontSize);
}

// 3.7 Завершение перетаскивания

// Деталь встает в левый верхний угол места вставки, остаток делится на правый и нижний.
// Направление реза решает, какой из них идет во всю длину места
const cutDrop = () => {
    drag.left = drop.left;
    drag.top = drop.top;
    placeDrag(drag);

    const {left, top, width, height} = drop;
    const right = width - drag.width - task.kerf;
    const bottom = height - drag.height - task.kerf;

    if (bottom > 0) createDrop({
        left, top: top + drag.height + task.kerf, width: drag.cutDirection ? drag.width : width, height: bottom, busy: false
    });
    if (right > 0) createDrop({
        left: left + drag.width + task.kerf, top, width: right, height: drag.cutDirection ? height : drag.height, busy: false
    });

    drop.html.remove();
    drop.busy = true;

    syncSheets();
}

const canDropDrag = () => {
    if (drag.width <= drop.width && drag.height <= drop.height) return true;
    if (drag.rotated && drag.height <= drop.width && drag.width <= drop.height) {
        toRotateDrag();
        return true;
    }
    return false;
}

const dropDrag = (e) => {
    if (!move) return;
    e.preventDefault();
    e.stopPropagation();

    endMove();

    const q = e.currentTarget;
    zone = zones[q.parentElement.dataset.i];

    drag.drop = +q.dataset.i;
    drop = zone.drops[drag.drop];

    canDropDrag() ? cutDrop() : cancelDrag();
}

// 3.8 Вращения и изменение направления реза

const onDragClick = (e) => {
    e.preventDefault();
    if (down) {
        const q = e.currentTarget;
        zone = zones[q.parentElement.dataset.i];
        drag = zone.drags[q.dataset.i];
        toSelect(drag);
    }
}

const rotateDrag = () => {
    drop = zone.drops[drag.drop];

    if (drag.rotated && drag.height <= drop.width && drag.width <= drop.height) {
        toRotateDrag();
        clearDrop();
        cutDrop();
    }
}

const toRotateDrag = () => {
    [drag.width, drag.height] = [drag.height, drag.width];
    drag.html.style.width = '1px';
    drag.html.style.aspectRatio = `${drag.width} / ${drag.height}`;
    if (selected === drag) setSizes(drag);
}

const toRotateTake = () => {
    [take.width, take.height] = [take.height, take.width];
    take.html.style.width = d(take.width / task.width);
    take.html.style.aspectRatio = `${take.width} / ${take.height}`;
    if (selected === take) setSizes(take);
}

const rotatePiece = (i) => {
    take = takes[i];
    toSelect(null);
    toRotateTake();
    toSelect(take);
}

const changeCutDirection = () => {
    drop = zone.drops[drag.drop];

    if (drag.width < drop.width && drag.height < drop.height) {
        clearDrop();
        cutDrop();
    }
}

// 3.9 Кнопки изменений положения деталей и разрезов

rotatePieceButton.onclick = () => {
    if (!selected?.rotated) return;
    if (selected === take) toRotateTake();
    else if (selected === drag) rotateDrag();
}

const setCutDirectionButton = () => {
    const along = selected && selected === drag ? drag.cutDirection : cutDirection;
    cutDirectionButton.firstElementChild.classList.toggle('rotated', !along);
}

cutDirectionButton.onclick = () => {
    if (selected && selected === drag) {
        drag.cutDirection = !drag.cutDirection;
        changeCutDirection();
    } else {
        cutDirection = !cutDirection;
    }
    setCutDirectionButton();
}

// 3.10 Счетчики деталей

// Деталь, которой не осталось, скрывается из списка
const setTakeCount = (take, count) => {
    const q = take.html.parentElement;
    take.count = count;
    q.classList.toggle('hidden', !count);
    q.firstElementChild.firstChild.innerText = count;
}

const incTakeCount = (take) => setTakeCount(take, take.count + 1);
const decTakeCount = (take) => setTakeCount(take, take.count - 1);

const clearDrop = () => {
    toSelect(null);

    zone.html.appendChild(drop.html);
    drop.busy = false;

    zone.drags.forEach(q => {
        if (q.html && q !== drag && isOn(q, drop)) {
            q.html.remove();
            q.html = null;
            incTakeCount(takes[q.take]);
        }
    });
    zone.drops.forEach(q => {
        if (q.html && q !== drop && isOn(q, drop)) {
            q.html.remove();
            q.html = q.busy = null;
        }
    });
    const q = drag.html;
    drag.html = null;
    drag = {...drag, html: q};
    toSelect(drag);
}

const cancelDrag = () => {
    incTakeCount(take);
    toSelect(take);

    drag.html.remove();
    drag = null;

    syncSheets();
}

// 3.11 Нажатия и клики

const onPointerDown = (e, f) => {
    e.preventDefault();
    down = {x: e.clientX, y: e.clientY, f, t: e.currentTarget};
}

// Размеры внутри выбранной детали
const setSizes = (q) => q.html.innerHTML = sizeHtml(q.width, q.height, q.width * scaleHtml, q.height * scaleHtml);

const toSelect = (q) => {
    if (selected) {
        selected.html.classList.remove('selected');
        selected.html.innerHTML = '';
    }
    selected = selected === q ? null : q;
    if (selected) {
        selected.html.classList.add('selected');
        setSizes(selected);
    }
    selected && rotatePieceButton.classList.toggle('hidden', !selected.rotated);
    setCutDirectionButton();
}

const endClick = () => (down = null);

const isDrag = (e) => (Math.abs(down.x - e.clientX) > minDrag || Math.abs(down.y - e.clientY) > minDrag);

const tryStartDrag = (e) => {
    if (!down) return;
    e.preventDefault();
    if (isDrag(e)) {
        const {x, y, t, f} = down;
        down = null;
        f(x, y, t);
    }
}

window.addEventListener('pointerup', endClick);
window.addEventListener('pointercancel', endClick);
window.addEventListener('pointermove', tryStartDrag);

// 3.12 Разделитель

let start = null;

function onDragStart(e) {
    e.preventDefault();
    gutter.classList.add('active');
    start = {
        y: e.clientY, height: takeArea.getBoundingClientRect().height
    }
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none';
}

function onDragMove(e) {
    if (start) {
        e.preventDefault();
        const height = Math.max(start.height + start.y - e.clientY, 40);
        cuttingPage.style.gridTemplateRows = `1fr 6px ${height}px`;
    }
}

function onDragEnd(e) {
    if (start) {
        e.preventDefault();
        start = null;
        gutter.classList.remove('active');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
    }
}

gutter.addEventListener('pointerdown', onDragStart);
document.addEventListener('pointermove', onDragMove);
document.addEventListener('pointerup', onDragEnd);
document.addEventListener('pointercancel', onDragEnd);

// 4. Печать

// 4.1 Вычисление статистики

const valuePdf = (value, unit) => `<span class="just">${+value} <span class="gray">${unit}</span></span>`

const edgingLengths = Array(edgingIcons.length).fill(0);

let cutsLength;
let piecesArea;
let scrapsArea;
let piecesCount;

const calc = () => {
    edgingLengths.fill(0);
    piecesArea = 0;
    piecesCount = 0;

    takes.forEach(({count}, i) => {
        count = pieces[i].count - count;
        if (!count) return;
        const {width, height, edging: {up, down, left, right}} = pieces[i];

        if (up != null) edgingLengths[up] += count * width;
        if (down != null) edgingLengths[down] += count * width;
        if (left != null) edgingLengths[left] += count * height;
        if (right != null) edgingLengths[right] += count * height;

        piecesArea += count * width * height;
        piecesCount += count;
    });

    cutsLength = 0;
    scrapsArea = 0;
    // остатки тоньше пропила бывают нулевого или отрицательного размера — их не учитываем
    const shown = ({html, width, height}) => html && html.isConnected && width > 0 && height > 0;

    getCuttings().forEach(({width, height, edge, drags, drops}) => {
        scrapsArea += width * height;

        const rects = [
            ...drags.filter(shown).map(({left, top, width, height}) => [left, top, width, height, true]),
            ...drops.filter(shown).map(({left, top, width, height}) => [left, top, width, height, false])
        ];
        // резы между деталями и остатками + обрезка краев по периметру
        cutsLength += sawLength([edge, edge, width - 2 * edge, height - 2 * edge], rects) + (edge && 2 * (width + height));
    });
}

// Путь пилы: режем область сквозными резами, пока не отделим все детали.
// rects — детали (q[4] = true) и остатки внутри области
const sawLength = ([L, T, W, H], rects) => {
    if (!rects.some(q => q[4])) return 0;

    const X = findVerticalCut(rects);
    if (X < L + W) {
        const l = rects.filter(q => q[0] < X);
        const r = rects.filter(q => q[0] >= X);
        return H + sawLength([L, T, X - L, H], l) + sawLength([X + task.kerf, T, L + W - X - task.kerf, H], r);
    }

    const Y = findHorizontalCut(rects);
    if (Y < T + H) {
        const t = rects.filter(q => q[1] < Y);
        const b = rects.filter(q => q[1] >= Y);
        return W + sawLength([L, T, W, Y - T], t) + sawLength([L, Y + task.kerf, W, T + H - Y - task.kerf], b);
    }
    return 0;
}

const statisticsPdf = () => `<table>
    <thead><tr><th>${S.piecesCount}</th><th>${S.piecesArea}</th><th>${S.scrapsArea}</th><th>${S.cutsLength}</th></tr></thead>
    <tbody><td>${valuePdf(piecesCount, S.pcs)}</td>
    <td>${valuePdf((piecesArea / 1000000).toFixed(2), S.m2)}</td>
    <td>${valuePdf((scrapsArea / 1000000).toFixed(2), S.m2)}</td>
    <td>${valuePdf((cutsLength / 1000).toFixed(2), S.m)}</td></tbody></table>`

// 4.1. Загрузка

const cuttingsPdf = (task) => getCuttings().map(toScale).map((
    {w, h, drops, drags}
) => `<div class="break block"><div class="page">${task}${cuttingPdf(w, h, drops, drags)}${takesPdf(drags)}</div></div>`).join('\n');

const getScalePdf = () => Math.min(A.width / task.width, A.height / task.height);

const scrapsPdf = () => {
    const scraps = toCount(getCuttings()).map(([i, count]) => {
        const q = i < 0 ? task.sheet : task.scraps[i];
        return {...q, count};
    }).map(scrapPdf).join('\n')

    return scraps && `<table>
    <thead><tr><th>${S.length}</th><th>${S.width}</th><th>${S.edge}</th><th>${S.quantity}</th><th>${S.sheet}</th></tr></thead>
    <tbody>${scraps}</tbody></table>`;
}

const edgingsPdf = () => {
    const edgings = task.edgings.filter(q => q && edgingLengths[q.line]).map(edgingPdf).join('\n');

    return edgings && `<table>
    <thead><tr><th>${S.line}</th><th>${S.thickness}</th><th>${S.length}</th><th>${S.edging}</th></tr></thead>
    <tbody>${edgings}</tbody></table>`;
}

const rollsPdf = () => {
    const rolls = task.rolls.filter(Boolean).map(rollPdf).join('\n');

    return rolls && `<table>
    <thead><tr><th>${S.edging}</th><th>${S.inner}</th><th>${S.outer}</th><th>${S.length}</th><th>${S.roll}</th></tr></thead>
    <tbody>${rolls}</tbody></table>`;
}

// Страница печати фиксированной высоты: длинная таблица налезла бы на следующую, поэтому детали идут по PIECES_ON_PAGE на страницу
const PIECES_ON_PAGE = 25;

const piecesPdf = (i) => `<div class="table"><table>
    <thead><tr><th>#</th><th>${S.length}</th><th>${S.width}</th><th>${S.quantity}</th>
    <th>${S.rotation}</th><th>${S.piece}</th><th>${S.extra}</th></tr></thead>
    <tbody>${pieces.slice(i, i + PIECES_ON_PAGE).map((q, k) => piecePdf(q, i + k)).join('\n')}</tbody></table></div>`;

const getLogo = () => `<div class="logo">
    <svg viewBox="0 0 24 24" stroke-width="3">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="#4aaf8c" fill="none"/>
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="#7a82da" stroke-dasharray="20 100" stroke-dashoffset="-22" fill="none"/>
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="#c97b72" stroke-dasharray="17 100" stroke-dashoffset="-5" fill="none"/>
        <line x1="10" y1="10" x2="23" y2="10" stroke="#c9a84c"/>
        <line x1="10" y1="1" x2="10" y2="23" stroke="#c9a84c"/>
    </svg>
    <span>whCut</span>
</div>`;

const getSigns = (logo) => `<div class="task">
    <div class="signs">
        <div class="sign"><span class="gray">${S.task}:</span><span>${task.title || ''}</span></div>
        <div class="sign"><span class="gray">${S.start}:</span><span>${toDate(task.start)}</span></div>
        <div class="sign"><span class="gray">${S.finish}:</span><span>${toDate(task.finish)}</span></div>
        ${logo}
    </div>
    <div class="signs">
        <div class="sign"><span class="gray">${S.material}:</span>${task.material || ''}<span id="material"></span></div>
        <div class="sign"><span class="gray">${S.thickness}:</span><span>${task.sheet.depth || ''} ${S.mm}</span></div>
    </div>
</div>`

// Страницы печати: сводка, детали по PIECES_ON_PAGE на страницу, листы
const setPrintPage = () => {
    calc();
    scalePdf = getScalePdf();

    const task = getSigns(getLogo());
    let html = `<div class="block"><div class="page">
        ${task}
        <div class="table">
            ${statisticsPdf()}<br><br>
            ${scrapsPdf()}<br><br>
            ${edgingsPdf()}<br><br>
            ${rollsPdf()}
        </div>
    </div></div>`;
    for (let i = 0; i < pieces.length; i += PIECES_ON_PAGE) {
        html += `<div class="break block"><div class="page">${task}${piecesPdf(i)}</div></div>`;
    }
    printPage.innerHTML = html + cuttingsPdf(task);
}

downloadCuttingButton.onclick = () => {
    setPrintPage();
    window.print();
}

// 4.2 Постановка задачи

const lines = ['<line stroke="var(--yellow-min)" x1="2" y1="3" x2="58" y2="3"/>', '<line stroke="var(--yellow-min)" x1="2" y1="3" x2="58" y2="3" stroke-dasharray="8 8"/>', '<path stroke="var(--yellow-min)" d="M 2 3 Q 5 2, 7 2 Q 10 2, 12 3 Q 14 4, 17 4 Q 20 4, 22 3 Q 25 2, 27 2 Q 30 2, 32 3 Q 35 4, 37 4 Q 40 4, 42 3 Q 45 2, 47 2 Q 50 2, 52 3 Q 55 4, 57 4 L 58 4"/>'];

const linePdf = (line) => line == null ? '' : `<svg class="line" viewBox="0 0 60 5">${lines[line]}</svg>`;

const flagPdf = (flag) => flag ? '<svg viewBox="0 0 24 24"><path stroke="var(--green-min)" stroke-width="3" d="M2 12L10 20L22 2"/></svg>' : '';

const whPdf = (width, height, {left, right, up, down}) => {
    const w = `<div class="col"><span>${width}</span>${linePdf(up)}${linePdf(down)}</div>`;
    const h = `<div class="col"><span>${height}</span>${linePdf(left)}${linePdf(right)}</div>`;
    return `<td>${w}</td><td>${h}</td>`
}

const countPdf = (count, i) => takes[i].count ? `<td style="white-space: nowrap; color: var(--red-min)">${count - takes[i].count} | ${takes[i].count}</td>` : `<td>${count}</td>`;

const piecePdf = ({width, height, count, rotated, text, extra, edging}, i) => `<tr>
    <td>${i + 1}</td>
    ${whPdf(width, height, edging)}
    ${countPdf(count, i)}
    <td>${flagPdf(rotated)}</td>
    <td class="name">${text || ""}</td>
    <td>${flagPdf(extra)}</td>
</tr>`;

const edgingPdf = ({line, thick, text}) => `<tr>
    <td>${linePdf(line)}</td>
    <td>${thick}</td>
    <td class="data">${valuePdf((edgingLengths[line] / 1000).toFixed(1), S.m)}</td>
    <td class="name">${text || ""}</td>
</tr>`;

const rollPdf = ({line, inner, outer, length}) => `<tr>
    <td>${linePdf(line)}</td>
    <td>${inner}</td>
    <td>${outer}</td>
    <td class="data">${valuePdf((length / 1000).toFixed(1), S.m)}</td>
    <td class="name"></td>
</tr>`;

const scrapPdf = ({width, height, edge, count, text}) => `<tr>
    <td>${width}</td>
    <td>${height}</td>
    <td>${valuePdf(edge, S.mm)}</td>
    <td>${count}</td>
    <td class="name">${text || ""}</td>
</tr>`;

// 4.3 Раскрой

const getRectStyle = (left, top, width, height) => `left: ${left}mm;top: ${top}mm;width: ${width}mm;height: ${height}mm;`;
const getSizeStyle = (width, height) => `width: ${width}mm;height: ${height}mm;`;

const backPdf = (style, zIndex) => `<div class="back" style="${style};z-index: ${zIndex}"></div>`

const dragPdf = (style, size, index) => `<div class="rect" style="${style}">${size}${index}</div>`
const dropPdf = (style, size) => `<div class="rect gray" style="${style}">${size}</div>`

const indexPdf = (index, width, height) => {
    const n = index.toString().length + 1;
    const fontSize = Math.min(width / n, height / 1.2, 3);
    return `<div class="index gray" style="font-size: ${fontSize}mm;">#${index + 1}.</div>`
}

const widthPdf = (width, w, h, fontSize) => {
    fontSize = Math.min(fontSize, w / width.toString().length, h / 1.2);
    return fontSize > 2 ? `<div class="width" style="font-size: ${fontSize}mm">${width}</div>` : '';
}

const heightPdf = (height, h, w, fontSize) => {
    fontSize = Math.min(fontSize, h / height.toString().length, w / 1.2);
    return fontSize > 2 ? `<div class="height" style="font-size: ${fontSize}mm">${height}</div>` : '';
}

const sizePdf = (width, height, w, h) => {
    const fontSize = Math.min(5, (w + h) / (width.toString().length + height.toString().length + 2));
    return widthPdf(width, w, h, fontSize) + heightPdf(height, h, w, fontSize);
}

const tapePdf = (w, h) => {
    const lines = [];
    w = Math.floor(w);
    h = Math.floor(h);
    for (let y = 0; y <= h; y += 5) {
        lines.push(`<line x1=0 y1=${y} x2=${h - y} y2=${h}></line>`)
    }
    for (let x = 5; x <= w; x += 5) {
        lines.push(`<line x1=${x} y1=0 x2=${w} y2=${w - x}></line>`)
    }
    return `<svg class="tape" viewBox="0 0 ${w} ${h}">${lines.join('\n')}</svg>`
}

const dragsPdf = (drags) => drags.map(({l, t, w, h, width, height, i}) => {
    const style = getRectStyle(l, t, w, h);
    return dragPdf(style, sizePdf(width, height, w, h), indexPdf(i, w, h)) + backPdf(style, 3);
}).join('\n');

const dropsPdf = (places) => places.map(({l, t, w, h, width, height}) => {
    if (Math.min(w, h) <= 2 * task.kerf * scalePdf) return '';
    const s = getRectStyle(l, t, w, h);
    return dropPdf(s, sizePdf(width, height, w, h)) + backPdf(s, 1);
}).join('\n');

const takePdf = (i, count) => {
    const {width, height, edging} = pieces[i];
    return `<tr><td>${i + 1}</td>${whPdf(width, height, edging)}<td>${count}</td></tr>`
}

const toCount = (t) => {
    const counts = t.reduce((acc, {i}) => {
        acc[i] = (acc[i] || 0) + 1;
        return acc;
    }, {});
    return Object.entries(counts);
}

const takesPdf = (drags) => {
    const takes = toCount(drags).map(([i, count]) => takePdf(+i, count)).join('\n');

    return `<div class="takes"><table>
    <thead><tr><th>#</th><th>${S.length}</th><th>${S.width}</th><th>${S.quantity}</th></tr></thead>
    <tbody>${takes}</tbody>
</table></div>`;
}

const cuttingPdf = (w, h, drops, drags) => `<div class="cutting" style="${getSizeStyle(w, h)}">
     <div class="base"></div>
     ${tapePdf(w, h)}
     ${dragsPdf(drags)}
     ${dropsPdf(drops)}
</div>`;

const getCuttings = () => zones.filter(({drags}) => drags.some(q => q.html));

const toScale = ({width, height, drops, drags}) => ({
    w: width * scalePdf,
    h: height * scalePdf,
    drops: drops.filter(({html}) => html && html.isConnected).map(({top, left, width, height}) => ({
        width, height, l: left * scalePdf, t: top * scalePdf, w: width * scalePdf, h: height * scalePdf
    })),
    drags: drags.filter(({html}) => html && html.isConnected).map(({top, left, width, height, take}) => ({
        width, height, i: take, l: left * scalePdf, t: top * scalePdf, w: width * scalePdf, h: height * scalePdf
    }))
});

// 4.4 Выгрузка в PDF без библиотек: каждая страница печати рисуется в картинку, картинки собираются в PDF

// Страница как .page в style.css, но на 7 мм шире: логотип в полосе заказа выступает за край
const PAGE = {width: 216, height: 292};
const MM = 96 / 25.4; // пикселей CSS в миллиметре
const PT = 72 / 25.4; // пунктов PDF в миллиметре

// Стили приложения вместе с правилами печати, экранированные для XML
const getPdfCss = () => [...document.styleSheets].flatMap(q => [...q.cssRules]).flatMap(q => q.media ? [...q.cssRules] : [q])
    .map(q => q.cssText).join('\n').replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Страница -> JPEG: браузер рисует HTML внутри SVG, SVG рисуется на canvas.
// Масштаб задан через CSS: viewBox для HTML внутри SVG Safari не применяет.
// Размер svg продублирован в style, иначе на него действует правило для иконок (svg 50px)
const pageJpeg = async (canvas, css, block) => {
    const {width, height} = canvas;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" style="width: ${width}px; height: ${height}px; min-width: 0; padding: 0">
<foreignObject width="${width}" height="${height}"><div xmlns="http://www.w3.org/1999/xhtml" id="print" style="display: block; width: ${PAGE.width}mm; height: ${PAGE.height}mm; transform: scale(${width / PAGE.width / MM}); transform-origin: 0 0">
<style>${css}</style>${new XMLSerializer().serializeToString(block)}</div></foreignObject></svg>`;

    const img = new Image();
    await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0);

    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.85));
    return new Uint8Array(await blob.arrayBuffer());
}

// PDF из JPEG-страниц: картинка вставляется как есть и вписывается в A4 с полями 10 мм, внизу номер страницы
const pdfOf = (jpegs, width, height) => {
    const parts = [];
    const offsets = [];
    let size = 0;

    const add = (q) => {
        q = typeof q === 'string' ? new TextEncoder().encode(q) : q;
        parts.push(q);
        size += q.length;
    }
    const obj = (...body) => {
        offsets.push(size);
        add(`${offsets.length} 0 obj\n`);
        body.forEach(add);
        add('\nendobj\n');
    }

    const k = Math.min(190 / PAGE.width, 277 / PAGE.height) * PT;
    const [w, h, x, y] = [PAGE.width * k, PAGE.height * k, 10 * PT, 287 * PT - PAGE.height * k].map(q => q.toFixed(2));
    const n = jpegs.length;

    add('%PDF-1.4\n');
    obj('<< /Type /Catalog /Pages 2 0 R >>');
    obj(`<< /Type /Pages /Count ${n} /Kids [${jpegs.map((_, i) => `${3 + 3 * i} 0 R`).join(' ')}] >>`);
    jpegs.forEach((jpeg, i) => {
        const draw = `q ${w} 0 0 ${h} ${x} ${y} cm /I Do Q BT /F 9 Tf 0.5 g ${x} 14 Td (${i + 1}/${n}) Tj ET`;
        obj(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Contents ${4 + 3 * i} 0 R `
            + `/Resources << /XObject << /I ${5 + 3 * i} 0 R >> /Font << /F << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> >>`);
        obj(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`);
        obj(`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`, jpeg, '\nendstream');
    });

    const xref = size;
    add(`xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n` + offsets.map(q => `${String(q).padStart(10, '0')} 00000 n \n`).join(''));
    add(`trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    return new Blob(parts, {type: 'application/pdf'});
}

// PDF уходит в меню (поделиться): почта, мессенджеры, файлы. Если меню не открылось, PDF скачивается
const sharePdf = (pdf) => {
    const file = new File([pdf], `${(getTaskTitle(task) || S.appName).replace(/[\\/:*?"<>|]/g, '-')}.pdf`, {type: 'application/pdf'});
    navigator.share({files: [file]}).catch(e => {
        if (e.name === 'AbortError') return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(file);
        a.download = file.name;
        a.click();
    });
}

shareCuttingButton.onclick = async () => {
    setPrintPage();

    cutOverlayScreen.style.display = 'flex';
    try {
        // один canvas на все страницы: телефону хватает памяти и на большой заказ
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(PAGE.width * MM * 2);
        canvas.height = Math.round(PAGE.height * MM * 2);

        const css = getPdfCss();
        const jpegs = [];
        for (const block of printPage.children) jpegs.push(await pageJpeg(canvas, css, block));
        sharePdf(pdfOf(jpegs, canvas.width, canvas.height));
    } catch (e) {
        // если браузер не смог нарисовать страницы, остается обычная печать
        console.error(e);
        window.print();
    } finally {
        cutOverlayScreen.style.display = 'none';
    }
}

// Кнопка (поделиться) есть только на телефонах, которые умеют отправлять файлы
const canSharePdf = matchMedia('(pointer: coarse)').matches && navigator.canShare?.({files: [new File([], 'a.pdf', {type: 'application/pdf'})]});
shareCuttingButton.classList.toggle('hidden', !canSharePdf);

// 5. Автоматический раскрой

const takesRect = () => takes.filter(({count}) => count > 0).map(
    ({width, height, rotated, count}) => [width + task.kerf, height + task.kerf, rotated, count]);

const dropsRect = () => zones.flatMap(({drops}) => drops.filter(({busy}) => busy === false)).map(
    ({width, height}) => [width + task.kerf, height + task.kerf]);

// 5.1 Раскрой на клиенте

// Лист режется на полосы, полоса — на колонки одинаковых деталей.
// Сколько лучших вариантов хранить: в точке полосы (по ширине), в точке листа (по высоте) и между листами
const BEST_IN_STRIP = 3;
const BEST_IN_SHEET = 3;
const BEST_CUTS = 7;

// Хеш остатков деталей: одинаковые остатки дают одно число, совпадение у разных практически невозможно
const HASH = [];
const hashOf = (counts) => counts.reduce((s, c, i) => s + c * (HASH[i] ??= Math.floor(Math.random() * 2 ** 36)), 0);

const getVerticalPacks = (takes, counts) => {
    const dst = [];

    takes.forEach(([width, height, rotated], i) => {
        const b = width * height;

        function add(w, h) {
            if (w > line.width) return;
            const takes = [i];

            let height = h;
            let busy = b;

            while (height <= line.height && takes.length <= counts[i]) {
                dst.push({width: w, height, busy, takes: [...takes], i, m: takes.length});

                height += h;
                busy += b;
                takes.push(i);
            }
        }

        rotated && add(height, width);
        add(width, height);
    });
    return dst.sort((a, b) => b.height - a.height || b.width - a.width).slice(0, 16);
}

// Лучшее заполнение полосы line колонками из packs: DP по ширине
const cutHorizontalLine = (packs, counts, fit) => {
    const W = line.width;
    const states = new Array(W + 1);
    const hash = hashOf(counts);
    let S = null;

    // первая колонка задает высоту полосы, кроме последней полосы листа
    packs.forEach((pack, k) => {
        if (!fit || pack.height === line.height) {
            (states[pack.width] ??= []).push({busy: pack.busy, hash: hash - HASH[pack.i] * pack.m, k, n: 0, left: 0});
        }
    });

    for (let left = 1; left <= W; left++) {
        // точку, где заполнено не больше, чем левее, не продолжаем: левее остается больше места
        if (!states[left] || (S && states[left].every(q => q.busy <= S.busy))) continue;

        const q = states[left] = getBestStates(states[left].sort((u, v) => v.busy - u.busy || u.k - v.k), BEST_IN_STRIP);
        S = q[0];

        for (let n = 0; n < q.length; n++) {
            const s = q[n];
            // остатки деталей считаем только для сохраненных состояний
            const rest = s.counts = (s.left ? states[s.left][s.n].counts : counts).slice();
            rest[packs[s.k].i] -= packs[s.k].m;

            for (let k = s.k; k < packs.length; k++) {
                const {width, busy, i, m} = packs[k];
                const l = left + width;
                if (l <= W && rest[i] >= m && s.busy + busy > S.busy) {
                    (states[l] ??= []).push({busy: s.busy + busy, hash: s.hash - HASH[i] * m, k, n, left});
                }
            }
        }
    }

    line.packs = [];
    line.busy = S ? S.busy : 0;
    for (; S; S = S.left ? states[S.left][S.n] : null) line.packs.unshift(packs[S.k]);
    calcFree();
}

const calcFree = () => {
    let h = 0;
    let w = 0;
    line.packs.forEach(({width, height}) => {
        if (height > h) h = height;
        w += width;
    })
    line.free = line.width * line.height - w * h;
}

const getHeights = (takes, counts) => {
    const dst = new Set([line.height]);

    takes.forEach(([width, height, rotated], i) => {
        if (counts[i] > 0) {
            if (rotated && height < width && width < line.height && height <= line.width) {
                dst.add(width);
            } else if (height < line.height && width <= line.width) {
                dst.add(height);
            }
        }
    });
    return Array.from(dst).sort((a, b) => b - a);
}

const getLineRects = (packs, takes, top) => {
    const dst = [];
    let left = 0;

    packs.forEach(pack => {
        let t = top;

        pack.takes.forEach(i => {
            const [width, height, rotated] = takes[i];

            const rotate = rotated && (width > pack.width || (width < height && height <= pack.width));

            const rect = rotate ? [left, t, height, width] : [left, t, width, height];
            dst.push(rect);

            t += rotate ? width : height;
        })
        left += pack.width;
    })
    return dst;
}

const getCounts = (packs, counts) => {
    packs.forEach(pack => pack.takes.forEach(i => counts[i]--));
    return counts;
}

// Первые n состояний с разными остатками деталей
const getBestStates = (src, n) => {
    const dst = [];
    for (const q of src) {
        if (dst.length && dst.at(-1).hash === q.hash) continue;
        dst.push(q);
        if (dst.length === n) break;
    }
    return dst;
}

const cutHorizontalLines = (width, height, takes) => {
    const counts = takes.map(q => q[3]);
    let S = {busy: 0, free: 0, packs: [], counts, hash: hashOf(counts), n: null};

    line = {width};

    const states = new Array(height + 1).fill(null);
    states[0] = [S];

    states.forEach((q, top) => {
        if (!q) return;

        states[top] = q = getBestStates(q.sort((u, v) => v.busy - u.busy || v.free - u.free), BEST_IN_SHEET);
        // высоту, на которой заполнено не больше, чем выше, не продолжаем
        if (top && q[0].busy <= S.busy) return;
        S = q[0];

        q.forEach(({busy, counts}, n) => {
            line.height = height - top;

            for (const h of getHeights(takes, counts)) {
                line.height = h;

                const packs = getVerticalPacks(takes, counts)
                cutHorizontalLine(packs, counts, top + h < height);
                if (!line.busy) break;

                const rest = getCounts(line.packs, [...counts]);
                const s = {busy: busy + line.busy, free: line.free, packs: line.packs, counts: rest, hash: hashOf(rest), top, n};
                const t = top + h;
                states[t] ? states[t].push(s) : (states[t] = [s]);
            }
        });
    });

    const lines = [];
    for (let s = S; s.busy; s = states[s.top][s.n]) lines.push(s.packs);

    // полосы от широкой к узкой: свободные места справа складываются в лесенку и сливаются в крупный остаток
    const used = (packs) => packs.reduce((w, q) => w + q.width, 0);
    lines.sort((a, b) => used(b) - used(a));

    // free — самый большой целый остаток: справа от полосы и до низа листа
    let top = 0;
    S.free = 0;
    S.rects = lines.flatMap(packs => {
        S.free = Math.max(S.free, (width - used(packs)) * (height - top));
        const rects = getLineRects(packs, takes, top);
        top += Math.max(...packs.map(q => q.height));
        return rects;
    });
    S.free = Math.max(S.free, width * (height - top));
    return S;
}

const cutVerticalLines = (width, height, takes) => {
    takes = takes.map(([width, height, rotated, count]) => [height, width, rotated, count]);
    const dst = cutHorizontalLines(height, width, takes);
    dst.rects = dst.rects.map(([top, left, height, width]) => [left, top, width, height]);
    return dst;
}

const fastCut = (drops, takes, n = BEST_CUTS) => {
    let src = [{busy: 0, free: 0, rects: [], takes}];

    for (const [width, height] of drops) {
        let dst = [];
        src.forEach(q => {
            [cutHorizontalLines, cutVerticalLines].forEach(f => {
                const {busy, free, rects, counts} = f(width, height, q.takes);

                dst.push({
                    busy: q.busy + busy,
                    free: Math.max(q.free, free),
                    rects: [...q.rects, rects],
                    takes: q.takes.map(([width, height, rotated], i) => [width, height, rotated, counts[i]]).filter(q => q[3] > 0)
                });
            });
        });
        src = dst;

        src.sort((a, b) => b.busy - a.busy || b.free - a.free);

        if (!src[0].takes.length) break;
        if (src.length > n) src.length = n;
    }
    const rects = src[0].rects;
    addRects(rects, drops);
}

// 5.2 Раскрой на сервере

const slowCut = (drops, takes) => fetch(ALGO_URL, {
    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({drops, takes})
})
    .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
    })
    .then(rects => {
        rects && addRects(rects, drops);
        syncSheets();
    })
    .catch(error => {
        console.error(error);
        // возвращаем раскрой, который был до запроса
        clearCutting();
        loadCut();
        syncSheets();
        alert(S.slowCutError);
    });

// Пока остаются детали, которые помещаются на лист, раскраиваем их на новый пустой лист внизу
const autoCut = (drops, rects) => {
    fastCut(drops, rects);
    syncSheets();

    while (takes.some(({width, height, rotated, count}) => count && fitSheet(width, height, rotated))) {
        fastCut(dropsRect(), takesRect());
        syncSheets();
    }
}

fastCutButton.onclick = (e) => {
    e.preventDefault();
    overlayCut(autoCut);
}

slowCutButton.onclick = () => {
    saveCut();
    clearCutting();
    overlayCut(slowCut);
}

clearCuttingButton.onclick = () => {
    clearCutting();
    syncSheets();
}

// 5.3 Отобразить раскрой

const setTake = (drag) => {
    take = null;

    for (let i = 0; i < takes.length; i++) {
        const {width, height, rotated, count} = takes[i];
        if (!count) continue;

        if (width === drag.width && height === drag.height) {
            drag.take = i;
            take = takes[i];
            if (!rotated) break;
        } else if (!take && rotated && width === drag.height && height === drag.width) {
            drag.take = i;
            take = takes[i];
        }
    }
    drag.rotated = take.rotated;
    decTakeCount(take);
}

const findCut = (q) => {
    let Y = q[0][1];
    for (const [x, y] of q) {
        if (x >= Y) break;
        if (y > Y) Y = y;
    }
    return Y;
}

const findVerticalCut = (rects) => findCut(rects.map(([left, top, width, height]) => [left, left + width]).sort((a, b) => a[0] - b[0] || b[1] - a[1]));

const findHorizontalCut = (rects) => findCut(rects.map(([left, top, width, height]) => [top, top + height]).sort((a, b) => a[0] - b[0] || b[1] - a[1]));

const asDrop = ([left, top, width, height], busy) => ({
    left: left + drop.left, top: top + drop.top, width: width - task.kerf, height: height - task.kerf, busy
});

const asDrag = ([l, t, w, h]) => ({
    left: l + drop.left, top: t + drop.top, width: w - task.kerf, height: h - task.kerf, drop: zone.drops.length
});

const findDrag = ([left, top, width, height], rects) => {
    let drag = rects.find(([l, t]) => left === l && top === t);
    if (drag) return drag;

    let L = width;
    let T = height;
    rects.forEach(([l, t]) => {
        L = Math.min(L, l - left);
        T = Math.min(T, t - top);
    });
    rects.forEach(q => {
        q[0] -= L;
        q[1] -= T;
    });
    return rects.find(([l, t]) => left === l && top === t);
}

const addCut = (drop, rects, create = true) => {
    if (!rects.length) {
        // место тоньше пропила уходит в опилки, остатком его не показываем
        if (drop[2] > task.kerf && drop[3] > task.kerf) createDrop(asDrop(drop, false));
        return;
    }
    if (create) {
        const drag = findDrag(drop, rects);

        createDrag(asDrag(drag));
        createDrop(asDrop(drop, true));
    }
    const [left, top, width, height] = drop;

    const T = findHorizontalCut(rects);
    const L = findVerticalCut(rects);
    const H = top + height - T
    const W = left + width - L

    const l = {
        drop: [left, top, width - W, height], rects: rects.filter(q => q[0] < L)
    };
    const r = {
        drop: [L, top, W, height], rects: rects.filter(q => q[0] >= L)
    };
    const t = {
        drop: [left, top, width, height - H], rects: rects.filter(q => q[1] < T)
    };
    const b = {
        drop: [left, T, width, H], rects: rects.filter(q => q[1] >= T)
    };

    if (!W && !H) return;

    // если возможны оба реза, выбираем тот, после которого остается больший цельный остаток
    const score = (q) => getScore(q.drop, q.rects);
    const vertical = W && (!H || Math.max(score(l), score(r)) >= Math.max(score(t), score(b)));

    const [first, second] = vertical ? [l, r] : [t, b];
    addCut(first.drop, first.rects, false);
    addCut(second.drop, second.rects);
}

const getScore = ([L, T, W, H], rects) => {
    if (rects.length === 0) return W * H;

    const R = L + W;
    const B = T + H;

    let l = R;
    let t = B;

    let r = L;
    let b = T;

    for (const [left, top, width, height] of rects) {
        const right = left + width;
        const bottom = top + height;
        if (left < l) l = left;
        if (top < t) t = top;
        if (right > r) r = right;
        if (bottom > b) b = bottom;
    }
    return Math.max(W * Math.max(t - T, B - b), H * Math.max(l - L, R - r))
}

const addRects = (rects, drops) => {
    let i = 0;

    toSelect(null);
    for (zone of zones) {
        zone.drops.filter(({busy}) => busy === false).forEach(q => {
            if (rects[i] && rects[i].length) {
                q.html.remove();
                q.busy = null;

                drop = q;
                addCut([0, 0, ...drops[i]], rects[i]);
            }
            i++;
        });
    }
}

// 5. Рулоны

const getRollLength = (inner, outer, thick) => Math.floor(Math.PI * (outer * outer - inner * inner) / 4 / thick);

// 6. Подсказки

const closeTipButton = document.getElementById('close-tip');
const tipOverlayScreen = document.getElementById('tip-overlay');

const tipModal = document.getElementById('tip');

for (const q of document.getElementsByClassName('to-tip')) {
    const tip = document.getElementById(q.id.slice(3));
    q.onclick = (e) => {
        e.stopPropagation();
        tipOverlayScreen.classList.add('open')
        tipModal.appendChild(tip);
        tipModal.classList.add('open');
    };
}

const closeTip = () => {
    tipOverlayScreen.classList.remove('open');
    tipModal.classList.remove('open');
    tipModal.lastElementChild.remove();
}

closeTipButton.onclick = closeTip;
tipOverlayScreen.onclick = (e) => {
    if (e.target === tipOverlayScreen) closeTip();
};
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && tipModal.classList.contains('open')) closeTip();
});

// 7. Печать на iphone

const setPrint = () => {
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIOS) htmlElement.style.setProperty('--size', '284mm');
}

// 8. Сохранение раскроя

const getKey = ({width, height, rotated}) => {
    const r = rotated ? ' ' : '-';
    return rotated && width < height ? height + r + width : width + r + height;
}

const getCounter = () => new Proxy({}, {
    get(obj, prop) {
        if (!(prop in obj)) obj[prop] = 0;
        return obj[prop];
    }
});

const saveCut = () => {
    task.cut = getCuttings().map(({drags, drops}) => {
        drags = drags.filter(({html}) => html);

        const drop = drops[0];
        const l = drop.left;
        const t = drop.top;

        const keys = drags.map(({take}) => getKey(takes[take]));
        const counts = getCounter();
        keys.forEach(k => counts[k]++);

        drops = drags.map(({drop}) => drops[drop]).concat(drops.filter(({busy}) => busy === false));
        drops = drops.map(({left, top, width, height, busy}) => [left - l, top - t, width, height, busy])
        drags = drags.map(({left, top, width, height}) => [left - l, top - t, width, height]);

        return {key: getKey(drop), counts: Object.entries(counts), drags, drops}
    });

    if (task.cut.length === 0) delete task.cut;
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Сохраняем раскрой, когда приложение сворачивают, закрывают или перезагружают
document.addEventListener('visibilitychange', () => document.hidden && page === cuttingPage && saveCut());

// Берет из cut раскрой зоны с ключом key, если для него хватает деталей
const getCutting = (cut, key, counts) => {
    const i = cut.findIndex(q => q.key === key && q.counts.every(([k, c]) => c <= counts[k]));
    if (i < 0) return;

    const [q] = cut.splice(i, 1);
    q.counts.forEach(([k, c]) => counts[k] -= c);
    return q;
}

const loadCut = () => {
    if (!task.cut) return false;
    let ok = false;

    const cut = [...task.cut];
    const counts = getCounter();
    pieces.forEach(q => counts[getKey(q)] += q.count);

    // в сохраненном раскрое листов может быть больше, чем в оценке
    const sheetKey = getKey(zoneJson(task.sheet).drops[0]);
    let n = task.cut.filter(q => q.key === sheetKey).length - zones.filter(q => q.i < 0).length;
    while (n-- > 0) addSheet();

    for (zone of zones) {
        const drop = zone.drops[0];
        const key = getKey(drop);

        const cutting = getCutting(cut, key, counts);
        if (cutting) {
            if (cutting.drags.length > 1) ok = true;

            drop.html.remove();
            zone.drops.length = 0;

            const l = drop.left;
            const t = drop.top;

            cutting.drops.forEach(([left, top, width, height, busy]) =>
                createDrop({left: left + l, top: top + t, width, height, busy})
            );
            cutting.drags.forEach(([left, top, width, height], i) =>
                createDrag({left: left + l, top: top + t, width, height, drop: i})
            );
        }
    }
    if (ok) syncSheets();
    return ok;
}

// Модальное окно

const question = document.getElementById('question');
const modal = document.getElementById('modal');

const confirmAction = document.getElementById('confirm');
const cancelAction = document.getElementById('cancel');

cancelAction.onclick = () => {
    modal.hidden = true;
}

modal.onclick = e => {
    if (e.target === modal) modal.hidden = true;
};

removeTaskButton.onclick = () => {
    if (!task) return;

    if (task.pieces.some(Boolean) || task.scraps.some(Boolean)) {
        question.innerText = S.removeTaskQuestion;
        modal.hidden = false;
    } else {
        removeTask();
    }
}

confirmAction.onclick = (e) => {
    e.preventDefault();
    modal.hidden = true;
    removeTask();
};

// Начальная загрузка

(function () {
    loadTheme();
    setLanguage();
    loadTasks();
    setTasks();
    setPrint();
})();
