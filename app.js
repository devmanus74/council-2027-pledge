const pledgeForm = document.getElementById("pledgeForm");

const submitButton = document.getElementById("submitPledge");

const submissionMessage = document.getElementById(
  "submissionMessage"
);

let submissionId = crypto.randomUUID();

pledgeForm.addEventListener("submit", async function (event) {

  event.preventDefault();

  if (!pledgeForm.reportValidity()) {
    return;
  }

  const photo = document.getElementById("photo").files[0];

  if (!photo) {
    submissionMessage.textContent =
      "Please upload your pledge photograph.";
    return;
  }

  if (
    !["image/jpeg", "image/png"].includes(photo.type) ||
    photo.size > 10 * 1024 * 1024
  ) {
    submissionMessage.textContent =
      "Please select a JPG or PNG photograph under 10 MB.";
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";

  submissionMessage.textContent =
    "Please wait while we save your pledge.";

  const formData = new FormData(pledgeForm);

  formData.set("submission_id", submissionId);

  try {

    const response = await fetch(
      CONFIG.SUBMISSION_FUNCTION,
      {
        method: "POST",

        headers: {
          apikey: CONFIG.SUPABASE_PUBLISHABLE_KEY
        },

        body: formData
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.error || "Submission could not be completed."
      );
    }

    submissionMessage.textContent =
      "Thank you! Your pledge details have been successfully submitted.";

    pledgeForm.reset();

    const preview = document.getElementById("preview");
    preview.removeAttribute("src");
    preview.style.display = "none";

    document.getElementById("removePhoto").hidden = true;

    submissionId = crypto.randomUUID();

    submitButton.textContent = "Submitted Successfully";

  } catch (error) {

    console.error("Submission error:", error);

    submissionMessage.textContent =
      error.message ||
      "Something went wrong. Please try again.";

    submitButton.disabled = false;
    submitButton.textContent = "Submit Pledge";

  }

});
