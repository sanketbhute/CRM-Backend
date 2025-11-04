import Enquiry from "../models/enquiry.js";

// Public enquiry submission
export const submitPublicEnquiry = async (req, res) => {
  const { name, email, courseInterest } = req.body;

  try {
    const enquiry = await Enquiry.create({
      name,
      email,
      courseInterest,
      claimed: false,
      counselorId: null,
    });
    res.status(201).json({ message: "Enquiry submitted successfully", enquiry });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Fetch all unclaimed leads
export const getPublicEnquiries = async (req, res) => {
  try {
    const unclaimed = await Enquiry.find({ claimed: false });
    res.status(200).json(unclaimed);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Fetch claimed leads (private enquiries for a counselor)
export const getPrivateEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find({ counselorId: req.user });
    res.status(200).json(enquiries);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Claim a public lead
export const claimLead = async (req, res) => {
  const enquiryId = req.params.id;
  const counselorId = req.user;

  try {
    const enquiry = await Enquiry.findById(enquiryId);
    if (!enquiry) return res.status(404).json({ message: "Enquiry not found" });

    if (enquiry.claimed) return res.status(409).json({ message: "Lead already claimed" });

    enquiry.claimed = true;
    enquiry.counselorId = counselorId;
    await enquiry.save();

    res.status(200).json({ message: "Lead claimed successfully", enquiry });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
