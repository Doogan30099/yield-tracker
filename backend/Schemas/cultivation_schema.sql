

CREATE TABLE rooms (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL,
    room_type VARCHAR(255) NOT NULL
);

CREATE TABLE strains (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL,
    notes TEXT
);




CREATE TABLE cycles (
    id SERIAL PRIMARY KEY,
    cycle_number VARCHAR(50) NOT NULL UNIQUE,
    room_id INT REFERENCES rooms(id),
    current_stage VARCHAR(255) NOT NULL,
    entered_propagation DATE NOT NULL,
    entered_vegetative DATE,
    entered_flowering DATE,
    date_harvested DATE,
    trim_start_date DATE,
    trim_end_date DATE
);

CREATE TABLE cycle_strain (
    id SERIAL PRIMARY KEY,
    cycle_number VARCHAR(50) NOT NULL,
    FOREIGN KEY (cycle_number) REFERENCES cycles(cycle_number) ON DELETE CASCADE, 
    strain_id INT REFERENCES strains(id) ,
    date_cloned DATE,
    clone_count INT,
    rooted_count INT,
    transplanted_count INT
);

CREATE TABLE environmental_readings (
    id SERIAL PRIMARY KEY,
    cycle_number VARCHAR(50) NOT NULL,
    FOREIGN KEY (cycle_number) REFERENCES cycles(cycle_number) ON DELETE CASCADE,
    reading_date DATE NOT NULL,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    temperature DECIMAL(5,2),
    humidity DECIMAL(5,2),
    co2_level DECIMAL(10,2),
    par DECIMAL(10,2),
    notes TEXT
);

CREATE TABLE irrigation_readings (
    id SERIAL PRIMARY KEY,
    cycle_strain_id INT NOT NULL,
    FOREIGN KEY (cycle_strain_id) REFERENCES cycle_strain(id) ON DELETE CASCADE,
    reading_date DATE NOT NULL,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    am_dryback DECIMAL(10,2),
    pm_dryback DECIMAL(10,2),
    p1_time TIMESTAMP,
    p1_amount DECIMAL(10,2),
    p2_time TIMESTAMP,
    p2_amount DECIMAL(10,2),
    ec DECIMAL(10,2),
    ph DECIMAL(10,2),
    soil_inputs TEXT,
    notes TEXT
);

CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    cycle_number VARCHAR(50) NOT NULL,
    FOREIGN KEY (cycle_number) REFERENCES cycles(cycle_number) ON DELETE CASCADE,
    department VARCHAR(255),
    task_name VARCHAR(255) NOT NULL,
    task_description TEXT,
    assigned_to VARCHAR(255),
    due_date DATE,
    completed BOOLEAN DEFAULT FALSE,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT
);

CREATE TABLE inventory_items (
    id SERIAL PRIMARY KEY,
    department VARCHAR(255) NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    qty_on_hand INT DEFAULT 0,
    needed_qty INT DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_requests (
    id SERIAL PRIMARY KEY,
    department VARCHAR(255) NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    qty_requested INT NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    notes TEXT,
    requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE maintenance_tickets (
    id SERIAL PRIMARY KEY,
    room_id INT REFERENCES rooms(id),
    description TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP
);