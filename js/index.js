// html elements
var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");
var siteContainerShape = document.getElementById("siteContainer");

// app variable
var siteList = JSON.parse(localStorage.getItem("siteList")) || [];
displayAllSites();

var nameRegex = /^[a-zA-Z0-9_-]{3,15}$/;
var urlRegex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9]{3,}\.(com|net|org)$/;

// function
function addUrl() {
  var isValid =
    validate(nameRegex, siteNameInput) && validate(urlRegex, siteUrlInput);

  if (isValid === true) {
    var site = {
      name: siteNameInput.value,
      url: siteUrlInput.value,
    };
    siteList.push(site);
    localStorage.setItem("siteList", JSON.stringify(siteList));
    displayUrl(siteList.length - 1);
  } else {
    Swal.fire({
      title:
        "<strong>Site Name or Url is not valid, Please follow the rules below :</strong>",
      icon: "error",
      html: `
    <h6>
          <i class="fa-solid fa-circle-arrow-right text-danger"></i> Site name
          must contain at least 3 characters
        </h6>
        <h6>
          <i class="fa-solid fa-circle-arrow-right text-danger"></i> Site URL must be a valid one
        </h6>
  `,
      showCloseButton: true,
    });
  }
}
function displayUrl(index) {
  var url = siteList[index].url;
  if (!url.startsWith("http")) {
    url = "https://" + url;
  }
  var siteCardMarkup = `<tr class="text-center">
              <th scope="row">${index + 1}</th>
              <td>${siteList[index].name}</td>
              <td>
                <button id="visitBtn" class="btn btn-success">
                  <a class="text-white" href="${url}" target="_blank"><i class="fa-solid fa-eye"></i> Visit</a>
                </button>
              </td>
              <td>
                <button id="deleteBtn" class="btn btn-danger" onclick="deleteSite(${index})">
                  <i class="fa-solid fa-trash-can"></i> Delete
                </button>
              </td>
            </tr>`;
  siteContainerShape.innerHTML += siteCardMarkup;
}
function displayAllSites() {
  for (var i = 0; i < siteList.length; i++) {
    displayUrl(i);
  }
}
function deleteSite(index) {
  siteList.splice(index, 1);
  localStorage.setItem("siteList", JSON.stringify(siteList));
  siteContainerShape.innerHTML = "";
  displayAllSites();
}
function validate(regex, input) {
  if (regex.test(input.value)) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true;
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }
}
