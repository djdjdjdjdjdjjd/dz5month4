const accessKey = "lxwfYzxGCvzYjOzb5FPabp10F8hyRv4yMIsKo-qbRZE";
let query = "";
let page = 1;

const modal = document.querySelector(".modal");
const openModal = document.querySelector(".open");
const closeModal = document.querySelector(".modal__head-btn");
const backdrop = document.querySelector(".backdrop");
const loadMoreBtn = document.getElementById("loadMoreBtn");

const getPhotos = async (searchQuery, pageNum = 1) => {
  try {
    const url = `https://api.unsplash.com/search/photos?query=${searchQuery}&page=${pageNum}&per_page=12&client_id=${accessKey}`;
    const response = await fetch(url);

    if (!response.ok) throw new Error("Ошибка загрузки");

    const data = await response.json();
    return data.results;
  } catch (e) {
    console.log(e);
    return [];
  }
};

const searchPhotos = async () => {
  query = document.getElementById("searchInput").value.trim();
  page = 1;

  document.querySelector(".row").innerHTML = "";
  loadMoreBtn.style.display = "none";

  const photos = await getPhotos(query, page);
  displayGallery(photos);

  if (photos.length > 0) {
    loadMoreBtn.style.display = "block";
  }
};

const displayGallery = (data) => {
  const gallery = document.querySelector(".row");
  data.forEach((photo) => {
    const content = document.createElement("div");
    content.className = "col-3";
    content.innerHTML = `
      <div
        class="gallery__content"
        style="
          background-image: url(${photo.urls.small});
          height: 300px;
          background-size: cover;
          background-repeat: no-repeat;
        "
      ></div>`;
    gallery.appendChild(content);
  });
};

const loadMorePhotos = async () => {
  page++;
  const photos = await getPhotos(query, page);
  displayGallery(photos);

  if (photos.length === 0) {
    loadMoreBtn.style.display = "none";
  }
};

loadMoreBtn.addEventListener("click", loadMorePhotos);

const openModalFunc = () => modal.classList.add("active");
const closeModalFunc = () => modal.classList.remove("active");

openModal?.addEventListener("click", openModalFunc);
closeModal?.addEventListener("click", closeModalFunc);
backdrop?.addEventListener("click", closeModalFunc);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModalFunc();
});
