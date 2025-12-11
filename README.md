## React FED - Redux Carousel

A common task is to create a component that manages its own state. Sometimes, part of this state needs to be exposed outside of the displayed view. The task here is to create a carousel that manages its own state, and exposes the "active" Card to the page "/2" or SecondPage.

[FirstPage](http://localhost:3000/1)

- Creating new Cards
- Selecting an active Card
- Deleting Cards
- Carousel thru the Card
- Display Card
- Card is an object containg ID and name

[SecondPage](http://localhost:3000/2)

- Displays the active Card

---

### Interview Tasks

1. Implement a controlled state to store new Cards i.e (useState, redux, localStorage, etc). New Cards should persist between routes within the same browser context. Explain the choice.

2. Clicking on "Create Card" should create a new Card. A Card should be initialized with a new unique ID and an empty "name". Cards should be displayed newest to oldest.

3. Clicking on a Card should select the element as active. Only a single Card can be active at a time.

4. Update the name handlers so that names can be updated and stored for each Card.

5. Clicking on the Delete button should delete the Card.

6. Clicking on the Previous button should select the card prior to the active card, or loop if it's the first Card. Default to the 1st Card if there is no active Card.

7. Clicking on the Next button should select the card after the active card or loop if it's the last Card. Default to the 1st Card if there is no active Card.

8. Previous and Next button should be disabled if there are no Cards.

9. The 2nd page should display the active Card.

---

_Bonus_: Refactor the prev and next handler to a single factory method which accepts "direction" or "number" as an argument.
