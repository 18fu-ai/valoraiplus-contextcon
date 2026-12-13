# Approved synthetic policy v1 (cents, no real procurement)
RULE BUDGET IF cents lte 1000000 ELSE REJECT : Request exceeds $10,000 cap.
RULE VENDOR IF restricted eq false ELSE REJECT : Restricted vendors cannot be approved.
RULE AUTH IF authorized eq true ELSE REJECT : Mandatory authorization must be present.
RULE EXCEPTION IF exception eq false ELSE ESCALATE : Exception requires human review.
