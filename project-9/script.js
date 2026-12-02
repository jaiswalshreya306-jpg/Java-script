

const body = document.querySelector('body');

body.addEventListener('click', (e) => {

    console.log(e.clientX, e.clientY);

    const circleElement = document.createElement('div');

    circleElement.classList.add('circle');
    circleElement.textContent = "Hi";

    const color = ['red', 'blue', 'orange', 'green', 'pink', 'purple'];

    circleElement.style.backgroundColor =
        color[Math.floor(Math.random() * color.length)];

    circleElement.style.top = `${e.clientY}px`;
    circleElement.style.left = `${e.clientX}px`;

    body.append(circleElement);
});
