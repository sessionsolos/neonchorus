// =============================================================================
// Neon Chorus — Contact page (Wix Velo)
// Element IDs:
//   #contactName       Input
//   #contactEmail      Input (type=email)
//   #contactProject    Dropdown
//   #contactBudget     Dropdown
//   #contactMessage    TextArea
//   #contactSubmit     Button
//   #contactStatus     Text — hidden by default, shown on submit feedback
//
// Backend wiring:
//   This file imports a backend module at /wix/backend/contact.jsw which sends
//   the inquiry to your inbox via wix-crm. Create that file in Wix's "Backend"
//   folder using the contents of `wix/backend/contact.jsw` from this repo.
// =============================================================================

import { sendInquiry } from 'backend/contact';

$w.onReady(function () {

  // Project type dropdown options
  if ($w('#contactProject')) {
    $w('#contactProject').options = [
      { label: 'Album / single rollout', value: 'album' },
      { label: 'Music video / film',     value: 'video' },
      { label: 'Brand identity',         value: 'brand' },
      { label: 'Tour / live campaign',   value: 'tour'  },
      { label: 'Site / e-commerce',      value: 'site'  },
      { label: 'Strategy / advisory',    value: 'strategy' },
      { label: 'Other',                  value: 'other' }
    ];
  }
  if ($w('#contactBudget')) {
    $w('#contactBudget').options = [
      { label: 'Under $10k',     value: 'lt-10' },
      { label: '$10k – $25k',    value: '10-25' },
      { label: '$25k – $75k',    value: '25-75' },
      { label: '$75k+',          value: 'gt-75' },
      { label: 'Not sure yet',   value: 'tbd'   }
    ];
  }

  if ($w('#contactStatus')) $w('#contactStatus').hide();

  if ($w('#contactSubmit')) {
    $w('#contactSubmit').onClick(async () => {
      const name    = ($w('#contactName')    && $w('#contactName').value) || '';
      const email   = ($w('#contactEmail')   && $w('#contactEmail').value) || '';
      const project = ($w('#contactProject') && $w('#contactProject').value) || '';
      const budget  = ($w('#contactBudget')  && $w('#contactBudget').value) || '';
      const message = ($w('#contactMessage') && $w('#contactMessage').value) || '';

      if (!name || !email || !message) {
        showStatus("Please fill in your name, email, and a quick note about the project.", true);
        return;
      }

      $w('#contactSubmit').label = 'Sending…';
      $w('#contactSubmit').disable();

      try {
        await sendInquiry({ name, email, project, budget, message });
        showStatus('Thanks — your inquiry is in. We\'ll be in touch within two business days.', false);
        clearForm();
      } catch (err) {
        console.error(err);
        showStatus('Something went wrong sending that. Email hello@neonchorus.com and we\'ll pick it up there.', true);
      } finally {
        $w('#contactSubmit').label = 'Send inquiry';
        $w('#contactSubmit').enable();
      }
    });
  }

  function showStatus(text, isError) {
    if (!$w('#contactStatus')) return;
    $w('#contactStatus').text = text;
    $w('#contactStatus').show('fade', { duration: 220 });
    $w('#contactStatus').customClassList.toggle('is-error', !!isError);
  }

  function clearForm() {
    ['#contactName','#contactEmail','#contactMessage'].forEach((id) => {
      if ($w(id)) $w(id).value = '';
    });
  }
});
