/**
 * AURA DASHBOARD PLATFORM CONTROLLER
 * Clean, verified, introductory DOM interaction code for presentation panels
 */

// Global tracking score storage variable
let activePointsScore = 0;

/**
 * 1. MULTI-SECTION TAB ROUTER SYSTEM
 * Handles panel swapping using standard hidden class modifiers
 */
function switchSection(sectionId, e) {
  // Collect all layout sections and remove active visual marker state rules
  const sections = document.querySelectorAll(".content-section");
  sections.forEach((sec) => sec.classList.remove("active"));

  // Clear active highlight states from navigation header controls
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach((btn) => btn.classList.remove("active"));

  // Reveal target chosen content frame container box
  document.getElementById(sectionId).classList.add("active");

  // Use the passed event safely to target the button
  if (e && e.currentTarget) {
    e.currentTarget.classList.add("active");
  } else if (window.event && window.event.srcElement) {
    // Fallback for older configurations
    window.event.srcElement.classList.add("active");
  }
}

/**
 * 2. CLIMATE THREAT INTERACTIVE MODAL REVEAL SYSTEM
 * Simple DOM toggle tool to expose consequences paragraphs using text element visibility nodes
 */
function toggleConsequence(paragraphId) {
  const targetParagraph = document.getElementById(paragraphId);

  if (targetParagraph) {
    // Toggle the .hidden utility rule on and off standard text tags instantly
    targetParagraph.classList.toggle("hidden");
  }
}

/**
 * 3. 3x3 TRACKER POINT ACCUMULATION ENGINE
 * Evaluates checked node assignments and targets main total display sheets
 */
function toggleTask(cardId, scoreValue) {
  const selectedTaskCard = document.getElementById(cardId);
  const scoreDisplayField = document.getElementById("scoreDisplay");

  // Branch logic mapping depending on whether task item already logs a checked rule block
  if (selectedTaskCard.classList.contains("checked")) {
    selectedTaskCard.classList.remove("checked");
    activePointsScore = activePointsScore - scoreValue;
  } else {
    selectedTaskCard.classList.add("checked");
    activePointsScore = activePointsScore + scoreValue;
  }

  // Direct string conversion mapping back to DOM text nodes safely
  scoreDisplayField.textContent = activePointsScore;
}

/**
 * 4. SIMULATED EARTH FUNDING CALCULATOR WIDGET
 * Reads native slide range values and logs an immediate estimated impact calculation string
 */
function updateFundingMetric() {
  const dynamicSlider = document.getElementById("fundingSlider");
  const badgeNumberValue = document.getElementById("fundingValue");
  const visualOutputString = document.getElementById("impactOutput");

  // Isolate sliding track numerical position values directly
  const currentDollarValue = parseInt(dynamicSlider.value) || 0;

  // Display current values inside text tracking components
  badgeNumberValue.textContent = currentDollarValue;

  // Run simple multiplication projection factor mechanics (e.g. 1 dollar = 3 tree saplings)
  const saplingsCalculated = currentDollarValue * 3;

  // Push the compiled sentence back straight to presentation layers
  visualOutputString.textContent =
    saplingsCalculated + " Saplings Funded / Month";
}

/**
 * 5. NETWORK CONTACT FORM HANDLER
 * Intercepts default action submit requests and launches clean browser tracking alert popups
 */
const formInterceptorNode = document.getElementById("liaisonForm");

if (formInterceptorNode) {
  formInterceptorNode.addEventListener("submit", function (browserEvent) {
    // Halt document execution reloads
    browserEvent.preventDefault();

    // Extract input parameter fields
    const identityString = document.getElementById("senderName").value.trim();
    const mailString = document.getElementById("senderEmail").value.trim();
    const statementString = document
      .getElementById("senderMessage")
      .value.trim();

    // Conditional checks mapping verification parameters
    if (identityString === "" || mailString === "" || statementString === "") {
      alert(
        "Error Logged: Kindly fill in all information parameters before submitting.",
      );
    } else {
      alert(
        "Secure Link Established! Thank you, " +
          identityString +
          ". Your observation transmission has been recorded successfully.",
      );
      formInterceptorNode.reset();
    }
  });
}
