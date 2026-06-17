-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT false,
    priority VARCHAR(20) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    action_url TEXT,
    icon TEXT
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_notifications_user_read ON notifications(user_id, is_read);
CREATE INDEX IF NOT EXISTS idx_notifications_user_created ON notifications(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_user_status ON notifications(user_id, is_read, priority, type);
CREATE INDEX IF NOT EXISTS idx_notifications_type ON notifications(type);
CREATE INDEX IF NOT EXISTS idx_notifications_priority ON notifications(priority);

-- Create user notification counts table
CREATE TABLE IF NOT EXISTS user_notification_counts (
    user_id TEXT PRIMARY KEY,
    unread_count INTEGER NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_counts_unread ON user_notification_counts(unread_count);

-- Create user notification breakdowns table
CREATE TABLE IF NOT EXISTS user_notification_breakdowns (
    user_id TEXT NOT NULL,
    priority VARCHAR(20) NOT NULL,
    notification_type VARCHAR(50) NOT NULL,
    unread_count INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, priority, notification_type),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert sample notifications
INSERT INTO notifications (id, user_id, type, title, message, is_read, priority, created_at, action_url, icon)
VALUES
    ('notif_001', 'user_001', 'Placement', 'New job opening: Software Engineer at Google', 'A new job opportunity has been matched with your profile', false, 'high', NOW() - INTERVAL '1 hour', '/jobs/123', 'workspace'),
    ('notif_002', 'user_001', 'Result', 'Final Results Published', 'The final exam results for CS401 are now available', false, 'normal', NOW() - INTERVAL '2 hours', '/results/cs401', 'assessment'),
    ('notif_003', 'user_001', 'Event', 'Campus Webinar: AI in Healthcare', 'Join us this Friday for an exciting webinar on AI applications in healthcare', true, 'low', NOW() - INTERVAL '1 day', '/events/ai-webinar', 'event'),
    ('notif_004', 'user_001', 'Placement', 'Interview Reminder: Tech Corp', 'You have an interview scheduled for tomorrow at 10 AM', true, 'high', NOW() - INTERVAL '2 days', '/interviews/456', 'assignment')
ON CONFLICT (id) DO NOTHING;

-- Insert user notification counts
INSERT INTO user_notification_counts (user_id, unread_count, updated_at)
VALUES ('user_001', 2, NOW())
ON CONFLICT (user_id) DO NOTHING;

-- Insert breakdowns
INSERT INTO user_notification_breakdowns (user_id, priority, notification_type, unread_count, updated_at)
VALUES
    ('user_001', 'high', 'Placement', 1, NOW()),
    ('user_001', 'normal', 'Result', 1, NOW()),
    ('user_001', 'low', 'Event', 0, NOW()),
    ('user_001', 'high', 'Result', 0, NOW())
ON CONFLICT (user_id, priority, notification_type) DO NOTHING;
