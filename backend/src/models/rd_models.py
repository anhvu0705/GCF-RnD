"""
R&D Models for Flask Application
Defines data models for R&D management system
"""

from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import json

db = SQLAlchemy()

class Project(db.Model):
    __tablename__ = 'projects'
    
    id = db.Column(db.Integer, primary_key=True)
    project_id = db.Column(db.String(20), unique=True, nullable=False)
    project_name = db.Column(db.String(200), nullable=False)
    project_type = db.Column(db.String(50), nullable=False)
    status = db.Column(db.String(50), nullable=False)
    priority = db.Column(db.String(20), nullable=False)
    start_date = db.Column(db.Date)
    end_date = db.Column(db.Date)
    assigned_to = db.Column(db.String(100))
    project_manager = db.Column(db.String(100))
    budget = db.Column(db.Float)
    
    # Business fields
    project_objective = db.Column(db.Text)
    core_idea = db.Column(db.Text)
    innovation_level = db.Column(db.String(20))
    success_criteria = db.Column(db.Text)
    expected_benefits = db.Column(db.Text)
    risk_assessment = db.Column(db.Text)
    
    # Market fields
    target_market = db.Column(db.String(200))
    market_size = db.Column(db.String(100))
    target_customer_segment = db.Column(db.Text)
    customer_profile = db.Column(db.Text)
    distribution_channels = db.Column(db.Text)
    geographic_focus = db.Column(db.String(200))
    market_trends = db.Column(db.Text)
    
    # Competition fields
    main_competitors = db.Column(db.Text)
    competitive_advantage = db.Column(db.Text)
    market_position = db.Column(db.Text)
    differentiation_strategy = db.Column(db.Text)
    competitor_price_range = db.Column(db.String(100))
    
    # Financial fields
    target_cost_price = db.Column(db.Float)
    target_selling_price = db.Column(db.Float)
    expected_margin = db.Column(db.Float)
    break_even_volume = db.Column(db.Integer)
    roi_target = db.Column(db.Float)
    investment_required = db.Column(db.Float)
    
    # Technical fields
    technical_challenges = db.Column(db.Text)
    production_complexity = db.Column(db.String(20))
    quality_standards = db.Column(db.Text)
    shelf_life_target = db.Column(db.String(50))
    packaging_requirements = db.Column(db.Text)
    regulatory_requirements = db.Column(db.Text)
    
    # Project management
    phase = db.Column(db.String(50))
    progress_percentage = db.Column(db.Integer)
    key_milestones = db.Column(db.Text)
    dependencies = db.Column(db.Text)
    resource_requirements = db.Column(db.Text)
    timeline_critical_path = db.Column(db.Text)
    
    # Metadata
    created_date = db.Column(db.DateTime, default=datetime.utcnow)
    last_updated = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    created_by = db.Column(db.String(100))
    last_updated_by = db.Column(db.String(100))
    notes = db.Column(db.Text)
    
    def to_dict(self):
        return {
            'id': self.id,
            'project_id': self.project_id,
            'project_name': self.project_name,
            'project_type': self.project_type,
            'status': self.status,
            'priority': self.priority,
            'start_date': self.start_date.isoformat() if self.start_date else None,
            'end_date': self.end_date.isoformat() if self.end_date else None,
            'assigned_to': self.assigned_to,
            'project_manager': self.project_manager,
            'budget': self.budget,
            'project_objective': self.project_objective,
            'core_idea': self.core_idea,
            'innovation_level': self.innovation_level,
            'success_criteria': self.success_criteria,
            'expected_benefits': self.expected_benefits,
            'risk_assessment': self.risk_assessment,
            'target_market': self.target_market,
            'market_size': self.market_size,
            'target_customer_segment': self.target_customer_segment,
            'customer_profile': self.customer_profile,
            'distribution_channels': self.distribution_channels,
            'geographic_focus': self.geographic_focus,
            'market_trends': self.market_trends,
            'main_competitors': self.main_competitors,
            'competitive_advantage': self.competitive_advantage,
            'market_position': self.market_position,
            'differentiation_strategy': self.differentiation_strategy,
            'competitor_price_range': self.competitor_price_range,
            'target_cost_price': self.target_cost_price,
            'target_selling_price': self.target_selling_price,
            'expected_margin': self.expected_margin,
            'break_even_volume': self.break_even_volume,
            'roi_target': self.roi_target,
            'investment_required': self.investment_required,
            'technical_challenges': self.technical_challenges,
            'production_complexity': self.production_complexity,
            'quality_standards': self.quality_standards,
            'shelf_life_target': self.shelf_life_target,
            'packaging_requirements': self.packaging_requirements,
            'regulatory_requirements': self.regulatory_requirements,
            'phase': self.phase,
            'progress_percentage': self.progress_percentage,
            'key_milestones': self.key_milestones,
            'dependencies': self.dependencies,
            'resource_requirements': self.resource_requirements,
            'timeline_critical_path': self.timeline_critical_path,
            'created_date': self.created_date.isoformat() if self.created_date else None,
            'last_updated': self.last_updated.isoformat() if self.last_updated else None,
            'created_by': self.created_by,
            'last_updated_by': self.last_updated_by,
            'notes': self.notes
        }

class Recipe(db.Model):
    __tablename__ = 'recipes'
    
    id = db.Column(db.Integer, primary_key=True)
    recipe_id = db.Column(db.String(20), unique=True, nullable=False)
    recipe_name = db.Column(db.String(200), nullable=False)
    project_id = db.Column(db.String(20), nullable=False)
    version = db.Column(db.String(10), nullable=False)
    description = db.Column(db.Text)
    status = db.Column(db.String(50), nullable=False)
    total_yield = db.Column(db.String(20))
    unit_cost = db.Column(db.Float)
    
    # Nutritional info
    calories_per_100g = db.Column(db.Float)
    protein_g = db.Column(db.Float)
    carbs_g = db.Column(db.Float)
    fat_g = db.Column(db.Float)
    fiber_g = db.Column(db.Float)
    sodium_mg = db.Column(db.Float)
    sugar_g = db.Column(db.Float)
    
    # Technical info
    ph_value = db.Column(db.Float)
    brix_degree = db.Column(db.Float)
    texture_firmness = db.Column(db.Float)
    color_l_value = db.Column(db.Float)
    color_a_value = db.Column(db.Float)
    color_b_value = db.Column(db.Float)
    
    # Processing info
    processing_steps = db.Column(db.Text)
    critical_temperature = db.Column(db.Float)
    processing_time = db.Column(db.Integer)
    equipment_required = db.Column(db.Text)
    
    # Quality control
    critical_control_points = db.Column(db.Text)
    quality_parameters = db.Column(db.Text)
    acceptance_criteria = db.Column(db.Text)
    
    # Regulatory
    regulatory_status = db.Column(db.String(100))
    health_claims = db.Column(db.Text)
    certifications_required = db.Column(db.Text)
    
    # Metadata
    created_date = db.Column(db.DateTime, default=datetime.utcnow)
    last_updated = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    created_by = db.Column(db.String(100))
    approved_by = db.Column(db.String(100))
    approval_date = db.Column(db.Date)
    
    def to_dict(self):
        return {
            'id': self.id,
            'recipe_id': self.recipe_id,
            'recipe_name': self.recipe_name,
            'project_id': self.project_id,
            'version': self.version,
            'description': self.description,
            'status': self.status,
            'total_yield': self.total_yield,
            'unit_cost': self.unit_cost,
            'calories_per_100g': self.calories_per_100g,
            'protein_g': self.protein_g,
            'carbs_g': self.carbs_g,
            'fat_g': self.fat_g,
            'fiber_g': self.fiber_g,
            'sodium_mg': self.sodium_mg,
            'sugar_g': self.sugar_g,
            'ph_value': self.ph_value,
            'brix_degree': self.brix_degree,
            'texture_firmness': self.texture_firmness,
            'color_l_value': self.color_l_value,
            'color_a_value': self.color_a_value,
            'color_b_value': self.color_b_value,
            'processing_steps': self.processing_steps,
            'critical_temperature': self.critical_temperature,
            'processing_time': self.processing_time,
            'equipment_required': self.equipment_required,
            'critical_control_points': self.critical_control_points,
            'quality_parameters': self.quality_parameters,
            'acceptance_criteria': self.acceptance_criteria,
            'regulatory_status': self.regulatory_status,
            'health_claims': self.health_claims,
            'certifications_required': self.certifications_required,
            'created_date': self.created_date.isoformat() if self.created_date else None,
            'last_updated': self.last_updated.isoformat() if self.last_updated else None,
            'created_by': self.created_by,
            'approved_by': self.approved_by,
            'approval_date': self.approval_date.isoformat() if self.approval_date else None
        }

class Ingredient(db.Model):
    __tablename__ = 'ingredients'
    
    id = db.Column(db.Integer, primary_key=True)
    ingredient_id = db.Column(db.String(20), unique=True, nullable=False)
    ingredient_name = db.Column(db.String(200), nullable=False)
    category = db.Column(db.String(100), nullable=False)
    supplier_id = db.Column(db.String(20))
    cost_per_unit = db.Column(db.Float)
    unit = db.Column(db.String(20))
    stock_level = db.Column(db.Float)
    min_stock_level = db.Column(db.Float)
    shelf_life_days = db.Column(db.Integer)
    storage_condition = db.Column(db.String(200))
    
    # Nutritional info
    calories_per_100g = db.Column(db.Float)
    protein_content = db.Column(db.Float)
    carb_content = db.Column(db.Float)
    fat_content = db.Column(db.Float)
    key_nutrients = db.Column(db.Text)
    
    # Technical info
    technical_function = db.Column(db.Text)
    solubility = db.Column(db.String(100))
    ph_range = db.Column(db.String(50))
    temperature_stability = db.Column(db.String(100))
    
    # Regulatory info
    regulatory_status = db.Column(db.String(100))
    approved_claims = db.Column(db.Text)
    usage_limitations = db.Column(db.Text)
    
    # Safety info
    allergen_declaration = db.Column(db.String(200))
    safety_warnings = db.Column(db.Text)
    handling_precautions = db.Column(db.Text)
    
    last_updated = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'ingredient_id': self.ingredient_id,
            'ingredient_name': self.ingredient_name,
            'category': self.category,
            'supplier_id': self.supplier_id,
            'cost_per_unit': self.cost_per_unit,
            'unit': self.unit,
            'stock_level': self.stock_level,
            'min_stock_level': self.min_stock_level,
            'shelf_life_days': self.shelf_life_days,
            'storage_condition': self.storage_condition,
            'calories_per_100g': self.calories_per_100g,
            'protein_content': self.protein_content,
            'carb_content': self.carb_content,
            'fat_content': self.fat_content,
            'key_nutrients': self.key_nutrients,
            'technical_function': self.technical_function,
            'solubility': self.solubility,
            'ph_range': self.ph_range,
            'temperature_stability': self.temperature_stability,
            'regulatory_status': self.regulatory_status,
            'approved_claims': self.approved_claims,
            'usage_limitations': self.usage_limitations,
            'allergen_declaration': self.allergen_declaration,
            'safety_warnings': self.safety_warnings,
            'handling_precautions': self.handling_precautions,
            'last_updated': self.last_updated.isoformat() if self.last_updated else None
        }

class Test(db.Model):
    __tablename__ = 'tests'
    
    id = db.Column(db.Integer, primary_key=True)
    test_id = db.Column(db.String(20), unique=True, nullable=False)
    recipe_id = db.Column(db.String(20), nullable=False)
    test_date = db.Column(db.Date, nullable=False)
    test_type = db.Column(db.String(100), nullable=False)
    tester_name = db.Column(db.String(100), nullable=False)
    results = db.Column(db.Text)
    score = db.Column(db.Float)
    attachments = db.Column(db.String(500))
    recommendations = db.Column(db.Text)
    status = db.Column(db.String(50), nullable=False)
    
    # Standardization info
    test_protocol = db.Column(db.String(200))
    standard_method = db.Column(db.String(200))
    acceptance_criteria = db.Column(db.Text)
    
    # Environment info
    test_conditions = db.Column(db.Text)
    equipment_used = db.Column(db.String(200))
    sample_size = db.Column(db.Integer)
    
    # Follow-up info
    action_items = db.Column(db.Text)
    retest_schedule = db.Column(db.Date)
    priority_level = db.Column(db.String(20))
    
    created_date = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'test_id': self.test_id,
            'recipe_id': self.recipe_id,
            'test_date': self.test_date.isoformat() if self.test_date else None,
            'test_type': self.test_type,
            'tester_name': self.tester_name,
            'results': self.results,
            'score': self.score,
            'attachments': self.attachments,
            'recommendations': self.recommendations,
            'status': self.status,
            'test_protocol': self.test_protocol,
            'standard_method': self.standard_method,
            'acceptance_criteria': self.acceptance_criteria,
            'test_conditions': self.test_conditions,
            'equipment_used': self.equipment_used,
            'sample_size': self.sample_size,
            'action_items': self.action_items,
            'retest_schedule': self.retest_schedule.isoformat() if self.retest_schedule else None,
            'priority_level': self.priority_level,
            'created_date': self.created_date.isoformat() if self.created_date else None
        }

class Task(db.Model):
    __tablename__ = 'tasks'
    
    id = db.Column(db.Integer, primary_key=True)
    task_id = db.Column(db.String(20), unique=True, nullable=False)
    task_name = db.Column(db.String(200), nullable=False)
    project_id = db.Column(db.String(20))
    assigned_to = db.Column(db.String(100))
    due_date = db.Column(db.Date)
    status = db.Column(db.String(50), nullable=False)
    priority = db.Column(db.String(20), nullable=False)
    description = db.Column(db.Text)
    progress = db.Column(db.Integer, default=0)
    
    # Resource info
    estimated_hours = db.Column(db.Float)
    budget_allocated = db.Column(db.Float)
    resource_type = db.Column(db.String(100))
    
    # Tracking info
    actual_hours = db.Column(db.Float)
    budget_used = db.Column(db.Float)
    effort_variance = db.Column(db.Float)
    
    # Quality info
    deliverables = db.Column(db.Text)
    acceptance_criteria = db.Column(db.Text)
    quality_check = db.Column(db.String(50))
    
    created_date = db.Column(db.DateTime, default=datetime.utcnow)
    completed_date = db.Column(db.Date)
    
    def to_dict(self):
        return {
            'id': self.id,
            'task_id': self.task_id,
            'task_name': self.task_name,
            'project_id': self.project_id,
            'assigned_to': self.assigned_to,
            'due_date': self.due_date.isoformat() if self.due_date else None,
            'status': self.status,
            'priority': self.priority,
            'description': self.description,
            'progress': self.progress,
            'estimated_hours': self.estimated_hours,
            'budget_allocated': self.budget_allocated,
            'resource_type': self.resource_type,
            'actual_hours': self.actual_hours,
            'budget_used': self.budget_used,
            'effort_variance': self.effort_variance,
            'deliverables': self.deliverables,
            'acceptance_criteria': self.acceptance_criteria,
            'quality_check': self.quality_check,
            'created_date': self.created_date.isoformat() if self.created_date else None,
            'completed_date': self.completed_date.isoformat() if self.completed_date else None
        }

