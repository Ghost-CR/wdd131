const list = document.querySelector("#list");
const input = document.querySelector("#favchap");
const button = document.querySelector("button");
const status = document.querySelector("#status");
const maxChapters = 10;
let chaptersArray = getChapterList() || [];

button.addEventListener("click", () => {
  if (input.value != '') {
    displayList(input.value);
    chaptersArray.push(input.value);
    setChapterList();
    input.value = '';
    input.focus();
  }
})

function displayList(item) 
{

}

/*
button.addEventListener("click", function () {
  const chapter = input.value.trim();

  if (chapter === "") {
    input.focus();
    return;
  }

  if (list.children.length >= maxChapters) {
    status.textContent =
      "You have reached the 10-chapter limit. Delete a chapter to add another.";
    input.focus();
    return;
  }
--
  */
function displayList(item) {
    const li = document.createElement("li");
    const deleteButton = document.createElement("button");

    li.textContent = item;
    deleteButton.textContent = "❌";
    deleteButton.type = "button";

    li.append(deleteButton);
    list.append(li);

    deleteButton.addEventListener("click", function () {
      list.removeChild(li);
      deleteChapter(item);
      status.textContent = "";
      input.focus();
})};


/*
  input.value = "";
  input.focus();

  if (list.children.length === maxChapters) {
    status.textContent =
      "You have reached the 10-chapter limit. Delete a chapter to add another.";
  }
});
*/
chaptersArray.forEach(chapter => {
  displayList(chapter)
});

function setChapterList() {
  localStorage.setItem('myFavBOMList', JSON.stringify(chaptersArray));
}

function getChapterList() {
  return JSON.parse(localStorage.getItem('myFavBOMList'));
}

function deleteChapter (chapter) {
  chapter = chapter.slice(0, chapter.length);
  chaptersArray = chaptersArray.filter((item) => item !== chapter);
  setChapterList();
}

