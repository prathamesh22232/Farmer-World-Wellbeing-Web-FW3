// controllers/serviceController.js (FINAL CORRECTED VERSION - ES Module)

// 1. Convert all 'require()' to 'import' statements (with .js extensions for local files)
import { 
    OFFICERS_DATA, 
    GOVT_RECIPIENTS, 
    FW3_TECH_LEAD, 
    TECHNICAL_FEEDBACK_LOG 
} from '../models/db.js';

import { sendEmailAlert } from '../utils/email.js'; // Ensure utility files are also .js
import { sendRealSmsAlert } from '../utils/sms.js'; // Ensure utility files are also .js
import transporter from '../config/nodemailer.js'; // Assuming nodemailer.js uses a default export

// Mock storage for appointments
const SOIL_APPOINTMENTS_LOG = []; 
let appointmentIdCounter = 1001; 

// ROUTE 3: BOOK SOIL TEST APPOINTMENT
// 2. Convert 'exports.functionName = ...' to 'export const functionName = ...'
export const bookAppointment = async (req, res) => {
    // Expected fields from the frontend
    const { farmerName, farmerPhone, village, landLocation, preferredDate } = req.body;

    // 1. Basic Validation
    if (!farmerName || !farmerPhone || !village || !landLocation || !preferredDate) {
        return res.status(400).json({ 
            success: false, 
            message: "Missing required fields for appointment booking." 
        });
    }

    const newAppointment = {
        id: `APPT${appointmentIdCounter++}`,
        farmerName,
        farmerPhone,
        village,
        landLocation,
        preferredDate,
        status: 'Pending',
        timestamp: new Date().toISOString()
    };

    try {
        // 2. Log the appointment
        SOIL_APPOINTMENTS_LOG.push(newAppointment);
        console.log(`[APPOINTMENT] ✅ New soil test booked: ${newAppointment.id} in ${village}`);

        // 3. Prepare and Send Alert Email to the concerned officer (using OFFICERS_DATA)
        const officerRecipient = OFFICERS_DATA; 

        const emailSubject = `NEW APPOINTMENT: Soil Test Request (${newAppointment.id})`;
        const emailHtml = `
            <h2>New Soil Testing Appointment Booked</h2>
            <p><strong>Appointment ID:</strong> ${newAppointment.id}</p>
            <p><strong>Farmer:</strong> ${farmerName} (Phone: ${farmerPhone})</p>
            <p><strong>Village:</strong> ${village}</p>
            <p><strong>Location Details:</strong> ${landLocation}</p>
            <p><strong>Preferred Date:</strong> ${preferredDate}</p>
            <hr>
            <p>Please contact the farmer to confirm the time and dispatch the soil testing kit/team.</p>
        `;

        await sendEmailAlert(officerRecipient, emailSubject, emailHtml);
        
        // 4. Send Success Response
        res.status(200).json({ 
            success: true, 
            message: `Appointment booked successfully! ID: ${newAppointment.id}. Officer notified.`,
            appointment: newAppointment
        });

    } catch (error) {
        console.error(`[APPOINTMENT] ❌ Failed to book or notify: ${error.message}`);
        res.status(500).json({ 
            success: false, 
            message: "Appointment saved, but failed to notify officer via email.", 
            error: error.message 
        });
    }
};

// ROUTE 4: EMERGENCY TRIGGER
// 2. Convert 'exports.functionName = ...' to 'export const functionName = ...'
export const emergencyTrigger = async (req, res) => {
    const { village, disasterType, severity } = req.body;
    if (!village || !disasterType || !severity)
        return res.status(400).json({ message: "Missing required fields." });

    console.log(`🚨 Emergency: ${disasterType} in ${village} (${severity})`);

    const smsMsg = `🚨 ALERT: ${disasterType} (Severity: ${severity}) in ${village}. All responders activate protocol.`;
    const emailSubject = `CRITICAL: EMERGENCY - ${disasterType} in ${village}`;
    const emailHtml = `
        <h2>Emergency Triggered</h2>
        <p><strong>Type:</strong> ${disasterType}</p>
        <p><strong>Village:</strong> ${village}</p>
        <p><strong>Severity:</strong> ${severity}</p>
        <p>Immediate action required by disaster response team.</p>
    `;

    try {
        // Get the values (recipient objects) from the GOVT_RECIPIENTS map
        const recipientsArray = Object.values(GOVT_RECIPIENTS); 

        // Filter for recipients to receive SMS and map to promises
        const smsPromises = recipientsArray
            .filter(r => r && r.role && r.role !== 'State Gov Disaster Cell')
            .map(r => sendRealSmsAlert(r, smsMsg));

        // Send email to State Gov Disaster Cell
        const stateGovRecipient = GOVT_RECIPIENTS.stateGov;
        const emailPromise = stateGovRecipient 
            ? sendEmailAlert(stateGovRecipient, emailSubject, emailHtml)
            : Promise.resolve({ status: 'Email Skipped', role: 'State Gov Disaster Cell' });
            
        await Promise.all([...smsPromises, emailPromise]);

        res.status(200).json({ success: true, message: "Emergency alerts sent." });
    } catch (error) {
        console.error(`[EMERGENCY] ❌ Failed to process alerts: ${error.message}`);
        res.status(500).json({ 
            success: false, 
            message: "Failed to send alerts due to internal error.", 
            error: error.message 
        });
    }
};

// ROUTE 5: SUBMIT TECH FEEDBACK
// 2. Convert 'exports.functionName = ...' to 'export const functionName = ...'
export const submitTechFeedback = async (req, res) => {
    const { feedbackType, feedbackDetails, villageTeamMember, villageName } = req.body;

    if (!feedbackDetails || !villageTeamMember) {
        return res.status(400).json({ message: "Feedback details and team member ID are required." });
    }

    const feedbackEntry = {
        timestamp: new Date().toISOString(),
        type: feedbackType,
        details: feedbackDetails,
        reporter: villageTeamMember,
        village: villageName || 'Unknown Village'
    };
    
    TECHNICAL_FEEDBACK_LOG.push(feedbackEntry);
    console.log(`[FEEDBACK] ✅ New ${feedbackType} received from ${villageTeamMember} in ${villageName}. Total: ${TECHNICAL_FEEDBACK_LOG.length}`);

    const emailSubject = `FW3 Feedback: [${feedbackType}] from ${villageTeamMember} (${villageName})`;
    const emailHtml = `
        <h3>Village Tech Team Feedback Submitted</h3>
        <p><strong>Type:</strong> ${feedbackType}</p>
        <p><strong>Village:</strong> ${villageName}</p>
        <p><strong>Reporter:</strong> ${villageTeamMember}</p>
        <hr>
        <h4>Details & Observations:</h4>
        <p>${feedbackDetails.replace(/\n/g, '<br>')}</p>
        <hr>
        <small>Total feedback received in session: ${TECHNICAL_FEEDBACK_LOG.length}</small>
    `;

    try {
        await sendEmailAlert(FW3_TECH_LEAD, emailSubject, emailHtml);

        res.status(200).json({ 
            success: true, 
            message: "Feedback submitted successfully. Tech Lead has been notified." 
        });
    } catch (error) {
        console.error(`[FEEDBACK] ❌ Failed to send notification email: ${error.message}`);
        res.status(500).json({ 
            success: false, 
            message: "Feedback logged but failed to notify Tech Lead via email.", 
            error: error.message 
        });
    }
};