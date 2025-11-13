// 1

const images = document.querySelectorAll('.image');

function cycle() {
    let tempSrc = images.item(0).attributes.getNamedItem('src').nodeValue;;
    for (let i = 0; i < images.length - 1; i++) {
        const image_i = images.item(i);
        const image_ip1 = images.item(i + 1);
        image_i.attributes.getNamedItem('src').nodeValue = image_ip1.attributes.getNamedItem('src').nodeValue
    }
    images.item(images.length - 1).attributes.getNamedItem('src').nodeValue = tempSrc;
}

function cycleREV() {
    let tempSrc = images.item(images.length - 1).attributes.getNamedItem('src').nodeValue;;
    for (let i = images.length - 1; i > 0; i--) {
        const image_i = images.item(i);
        const image_ip1 = images.item(i - 1);
        image_i.attributes.getNamedItem('src').nodeValue = image_ip1.attributes.getNamedItem('src').nodeValue
    }
    images.item(0).attributes.getNamedItem('src').nodeValue = tempSrc;
}

addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') {
        cycle();
    }
    else if (ev.key === 'ArrowRight') {
        cycleREV();
    }
});

// 2

const controls = document.querySelector('#controls');
const boxes = document.querySelector('#boxes');

function createBox() {
    let divEl = document.createElement('div');
    let boxNum = boxes.children.length;
    divEl.style.width = `${30 + 10 * boxNum}px`;
    divEl.style.height = `${30 + 10 * boxNum}px`;
    divEl.style.backgroundColor = `#${Math.floor(Math.random() * 16777216).toString(16)}`;
    boxes.appendChild(divEl);
}

function createBoxes(amount) {
    for (let i = 0; i < amount; i++) {
        createBox();
    }
}

function deleteBoxes() {
    while (boxes.children.length > 0) {
        boxes.firstChild.remove();
    }
}

controls.children.item(1).addEventListener('click', () => {
    let amount = parseInt(controls.children.item(0).value);
    createBoxes(amount);
})

controls.children.item(2).addEventListener('click', deleteBoxes);