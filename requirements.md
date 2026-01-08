# ArisTutor - Product Requirements Document

## 1. Overview

### 1.1 Product Vision
ArisTutor is a peer-to-peer academic support platform built around a shared internal credit system, designed to let students seamlessly switch between receiving help and providing it. All users join as students and interact with the same core interface, but the platform dynamically adapts the user experience depending on whether a user is currently seeking help or offering it.

### 1.2 Core Principles
- **Dual Role Flexibility**: Users can seamlessly switch between learner and tutor roles
- **Unified Interface**: Single interface that adapts based on user's current mode
- **Credit-Based Economy**: Internal credit system facilitates all transactions
- **Trust & Verification**: Grade verification system with clear visual indicators
- **Accessibility**: Support for multiple session types (instant, scheduled, group, asynchronous)

## 2. User Onboarding

### 2.1 Onboarding Flow
Users must complete a structured onboarding process upon first sign-up:

**Required Information:**
- Education level
- School year
- Courses taken
- Grades by subject
- Subjects comfortable helping others with
- General availability
- Session preferences (instant tutoring, scheduled sessions, or both)

**Verification Process:**
- Users upload report cards or transcripts during onboarding
- Verification is applied on a per-subject and per-level basis
- Unverified information remains visible but clearly distinguished
- Visual badges and labels indicate verification status throughout the app

### 2.2 Parent Account Linking (Minors)
- Users under 13 must link a parent account during onboarding
- Parent accounts have access to:
  - Session history
  - Recordings
  - Activity logs
- Communication for minors restricted to in-platform messaging only

## 3. Core User Interface

### 3.1 Home Dashboard
The central navigation hub that serves as the primary entry point after onboarding.

**Key Elements:**
- Two primary action buttons: "Get Help" and "Help Others"
- Current credit balance display
- Upcoming sessions
- Active requests
- Notifications
- UI emphasizes that both options are always available

### 3.2 Credit Wallet Screen
Dedicated screen for credit management.

**Displays:**
- Current credit balance
- Recent transactions
- Pending holds
- Credit history

**Credit Earning Methods:**
- Tutoring sessions
- Answering questions in Q&A section
- Uploading and selling notes
- Hosting group tutoring sessions
- Participating in accountability programs

**Credit Purchase:**
- Integrated payment gateways
- Select credit package
- Confirm payment details
- Immediate balance update upon successful payment

## 4. Get Help Flow

### 4.1 Discovery Interface
Marketplace-style interface for finding tutors.

**Search & Filter Controls:**
- Search bar
- Filter by:
  - Subject
  - Academic level
  - Availability
  - Price in credits
  - Verification status
  - Ratings
  - Session type

**Tutor Card Display:**
- Tutor's name
- Profile photo
- Subjects offered
- Verification badges
- Rating
- Reliability indicators
- Price per session
- Current availability status (e.g., "Available Now", "Next Available Tomorrow")

**Tutor Profile:**
- Detailed academic information
- Reviews
- Available time slots

### 4.2 Session Request Types

#### 4.2.1 Instant Tutoring
1. User selects subject
2. Submits request
3. Request sent to available peers meeting criteria
4. Tutors receive real-time notification
5. Tutor accepts or declines
6. Session begins immediately upon acceptance

#### 4.2.2 Scheduled Sessions
1. User selects from published time slots
2. Confirms session details
3. Proceeds to booking
4. Required credits placed on hold at booking
5. Credits automatically transferred when session ends

## 5. Help Others Flow

### 5.1 Tutor Dashboard
Interface shifts to tutor-focused view when "Help Others" is selected.

**Key Features:**
- Toggle availability status
- Manage subjects and prices
- View incoming requests
- Publish available time slots via calendar interface
- Adjust pricing per subject or session type

**Pricing System:**
- System-suggested price ranges based on:
  - Subject difficulty
  - Academic level
  - Demand
  - Tutor's ratings
- Tutors retain final control over pricing

**Analytics Display:**
- Completed sessions
- Earned credits
- Ratings
- Reliability indicators

## 6. Live Tutoring Sessions

### 6.1 Session Interface
Dedicated session screen accessible to both participants.

**Components:**
- Video panel
- Audio panel
- In-session chat
- Large collaborative whiteboard

**Whiteboard Features:**
- Freehand drawing
- Typed text
- Shapes
- File uploads (images, PDFs)
- Real-time synchronization
- Seamless tool switching

**Session Management:**
- Visible session timer for both users
- Clear recording indicators
- Recording status transparency

### 6.2 Session Recording
- All sessions recorded by default
- Recordings saved and accessible from session history
- Access limited to:
  - Session participants
  - Linked parent accounts (for minors)
  - Moderators (if report filed)

### 6.3 Session Completion
After session ends:
- Redirect to completion screen
- Review session details
- Submit ratings
- Submit short written feedback

## 7. Asynchronous Q&A Section

### 7.1 Question Posting
- Accessible from main navigation
- Users post academic questions
- Optional credit bounty attachment
- Bounty encourages faster or more detailed responses

### 7.2 Answer Submission
- Browse questions by subject and level
- Submit answers
- Question owners mark answers as accepted
- Automatic credit transfer if bounty offered
- Accepted answers highlighted
- Reputation building through consistent, high-quality contributions

## 8. Notes Marketplace

### 8.1 Note Upload
Users can upload notes with:
- Title
- Description
- Preview
- Price in credits

### 8.2 Note Purchase
- Browseable library interface
- Preview content before purchasing
- After purchase, notes unlocked and added to user's library
- Ratings and reviews help surface high-quality resources

## 9. Group Tutoring Sessions

### 9.1 Group Session Listings
- Similar to one-on-one session listings
- Display number of available seats
- Show price per participant
- Users can join directly from listings

### 9.2 Group Session Management
- Tutors manage attendance from tutor dashboard
- Tutors manage session details from tutor dashboard

## 10. Study Buddy Matching

### 10.1 Matching Process
- Dedicated section accessible from main navigation
- Users enter:
  - Goals
  - Subjects
  - Preferred schedules
- Matches suggested based on compatibility

### 10.2 Matched User Features
- In-platform messaging
- Schedule informal sessions within platform

## 11. Accountability Tools

### 11.1 Goal Setting
- Integrated into user dashboard
- Set goals
- Log progress
- Track streaks

### 11.2 Credit Commitment Programs
- Some programs involve refundable credit commitments
- Credits returned upon goal completion
- UI clearly communicates terms before participation

## 12. Reporting & Moderation

### 12.1 Reporting Tools
- Accessible throughout the app from:
  - Profiles
  - Sessions
  - Messages
  - Content listings

### 12.2 Moderation Process
- Moderation actions handled transparently
- Users notified of outcomes
- Moderators have access to recordings when reports filed

## 13. UI/UX Requirements

### 13.1 Design Principles
- **Unified Interface**: Feel cohesive and intuitive
- **Clear Transitions**: Smooth transitions between learning and teaching modes
- **Clarity**: Emphasize clarity, trust, and ease of use
- **Visual Hierarchy**: Clear badges and labels for verification status
- **Accessibility**: Support multiple interaction patterns

### 13.2 Visual Indicators
- Verification badges throughout the app
- Clear distinction between verified and unverified information
- Availability status indicators
- Recording indicators during sessions
- Credit balance visibility

### 13.3 User Experience Goals
- Quick help finding
- Easy knowledge contribution
- Simple credit management
- Frictionless participation in multiple academic support formats

## 14. Technical Requirements

### 14.1 Real-Time Features
- Real-time notifications for instant tutoring requests
- Live session synchronization (video, audio, whiteboard)
- Real-time chat during sessions

### 14.2 Payment Integration
- Integrated payment gateways for credit purchases
- Secure transaction processing
- Immediate balance updates

### 14.3 Data Storage
- Session recordings storage
- User profile data
- Academic verification documents
- Notes and content library
- Transaction history

### 14.4 Security & Privacy
- Secure document upload for verification
- Access control for recordings
- Parent account access controls
- Secure payment processing
- User data protection

## 15. Success Metrics

### 15.1 User Engagement
- Number of sessions completed
- Credit transactions volume
- User retention rates
- Time spent in app

### 15.2 Platform Health
- Tutor-to-learner ratio
- Average session ratings
- Verification completion rates
- Report resolution times

## 16. Future Considerations

### 16.1 Scalability
- Support for multiple languages
- International expansion
- Increased concurrent session capacity

### 16.2 Feature Enhancements
- Advanced matching algorithms
- Enhanced analytics for tutors
- Mobile app development
- Integration with learning management systems
