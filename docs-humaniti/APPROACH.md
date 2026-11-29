# Approach draft

The prototype uses local speech recognition and video sampling to assess classroom recordings without sending them to external AI services. The feedback provided by the organizer informed a weighted rubric covering introduction and rapport, questioning, supportive communication, conclusion and homework, and frame visibility. The application returns a provisional rating, timestamped transcript cues and practical recommendations. Audio quality statistics provide additional context.

The design separates observed signals from inferred teaching quality. Transcript keyword matches cannot prove individual engagement, identify speakers or establish the teacher's emotional state. Whole-frame brightness and sharpness do not reliably establish teacher camera quality. The current rubric supports English and is not yet calibrated on the supplied recordings. Local speech recognition may mishear children's voices, accents or overlapping speech.

Before submission, I would compare predictions with the supplied feedback, manually verify evidence timestamps, evaluate held-out recordings and document actual failures. The application uses temporary files, avoids persistent recording storage and requires an organizer-approved environment for processing confidential recordings. Deployment and real-recording validation remain pending.
