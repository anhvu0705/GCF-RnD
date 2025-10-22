"""
R&D API Routes for Flask Application
Provides REST API endpoints for R&D management system
"""

from flask import Blueprint, request, jsonify
from src.models.rd_models import db, Project, Recipe, Ingredient, Test, Task
from datetime import datetime
import pandas as pd
import os

rd_bp = Blueprint('rd', __name__)

# Helper function to load Excel data
def load_excel_data():
    """Load data from Excel file"""
    try:
        excel_path = '/home/ubuntu/RD_Database_Complete_Rich.xlsx'
        if not os.path.exists(excel_path):
            return None
        
        # Read all sheets
        excel_data = pd.read_excel(excel_path, sheet_name=None)
        return excel_data
    except Exception as e:
        print(f"Error loading Excel data: {e}")
        return None

# Dashboard endpoint
@rd_bp.route('/dashboard', methods=['GET'])
def get_dashboard():
    """Get dashboard summary data"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        # Calculate dashboard metrics
        projects_df = excel_data.get('Projects', pd.DataFrame())
        recipes_df = excel_data.get('Recipes', pd.DataFrame())
        tests_df = excel_data.get('Tests', pd.DataFrame())
        tasks_df = excel_data.get('Tasks', pd.DataFrame())
        costs_df = excel_data.get('Costs', pd.DataFrame())
        
        dashboard_data = {
            'summary': {
                'total_projects': int(len(projects_df)),
                'active_projects': int(len(projects_df[projects_df['Status'] == 'Đang thực hiện']) if 'Status' in projects_df.columns else 0),
                'total_recipes': int(len(recipes_df)),
                'pending_tests': int(len(tests_df[tests_df['Status'] == 'Đang thực hiện']) if 'Status' in tests_df.columns else 0),
                'total_budget': float(projects_df['Budget'].sum() if 'Budget' in projects_df.columns else 0),
                'total_costs': float(costs_df['Amount'].sum() if 'Amount' in costs_df.columns else 0)
            },
            'project_status': {k: int(v) for k, v in projects_df['Status'].value_counts().to_dict().items()} if 'Status' in projects_df.columns else {},
            'project_priority': {k: int(v) for k, v in projects_df['Priority'].value_counts().to_dict().items()} if 'Priority' in projects_df.columns else {},
            'recent_tests': tests_df.head(5).to_dict('records') if not tests_df.empty else [],
            'budget_by_project': projects_df[['Project_Name', 'Budget']].to_dict('records') if 'Project_Name' in projects_df.columns and 'Budget' in projects_df.columns else []
        }
        
        return jsonify(dashboard_data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Projects endpoints
@rd_bp.route('/projects', methods=['GET'])
def get_projects():
    """Get all projects"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        projects_df = excel_data.get('Projects', pd.DataFrame())
        if projects_df.empty:
            return jsonify([])
        
        # Convert NaN to None for JSON serialization
        projects_df = projects_df.where(pd.notnull(projects_df), None)
        projects = projects_df.to_dict('records')
        
        return jsonify(projects)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@rd_bp.route('/projects/<project_id>', methods=['GET'])
def get_project(project_id):
    """Get specific project"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        projects_df = excel_data.get('Projects', pd.DataFrame())
        if projects_df.empty:
            return jsonify({'error': 'Project not found'}), 404
        
        project = projects_df[projects_df['Project_ID'] == project_id]
        if project.empty:
            return jsonify({'error': 'Project not found'}), 404
        
        project = project.where(pd.notnull(project), None)
        return jsonify(project.to_dict('records')[0])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Recipes endpoints
@rd_bp.route('/recipes', methods=['GET'])
def get_recipes():
    """Get all recipes"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        recipes_df = excel_data.get('Recipes', pd.DataFrame())
        if recipes_df.empty:
            return jsonify([])
        
        recipes_df = recipes_df.where(pd.notnull(recipes_df), None)
        recipes = recipes_df.to_dict('records')
        
        return jsonify(recipes)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@rd_bp.route('/recipes/<recipe_id>', methods=['GET'])
def get_recipe(recipe_id):
    """Get specific recipe"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        recipes_df = excel_data.get('Recipes', pd.DataFrame())
        if recipes_df.empty:
            return jsonify({'error': 'Recipe not found'}), 404
        
        recipe = recipes_df[recipes_df['Recipe_ID'] == recipe_id]
        if recipe.empty:
            return jsonify({'error': 'Recipe not found'}), 404
        
        recipe = recipe.where(pd.notnull(recipe), None)
        return jsonify(recipe.to_dict('records')[0])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@rd_bp.route('/recipes/<recipe_id>/ingredients', methods=['GET'])
def get_recipe_ingredients(recipe_id):
    """Get ingredients for specific recipe"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        recipe_ingredients_df = excel_data.get('Recipe_Ingredients', pd.DataFrame())
        ingredients_df = excel_data.get('Ingredients', pd.DataFrame())
        
        if recipe_ingredients_df.empty or ingredients_df.empty:
            return jsonify([])
        
        # Filter ingredients for this recipe
        recipe_ings = recipe_ingredients_df[recipe_ingredients_df['Recipe_ID'] == recipe_id]
        
        # Join with ingredients data
        result = []
        for _, ing in recipe_ings.iterrows():
            ingredient_info = ingredients_df[ingredients_df['Ingredient_ID'] == ing['Ingredient_ID']]
            if not ingredient_info.empty:
                ingredient_data = ingredient_info.iloc[0].to_dict()
                ingredient_data['quantity'] = ing['Quantity']
                ingredient_data['unit'] = ing['Unit']
                ingredient_data['role'] = ing.get('Role', '')
                result.append(ingredient_data)
        
        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Ingredients endpoints
@rd_bp.route('/ingredients', methods=['GET'])
def get_ingredients():
    """Get all ingredients"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        ingredients_df = excel_data.get('Ingredients', pd.DataFrame())
        if ingredients_df.empty:
            return jsonify([])
        
        ingredients_df = ingredients_df.where(pd.notnull(ingredients_df), None)
        ingredients = ingredients_df.to_dict('records')
        
        return jsonify(ingredients)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Tests endpoints
@rd_bp.route('/tests', methods=['GET'])
def get_tests():
    """Get all tests"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        tests_df = excel_data.get('Tests', pd.DataFrame())
        if tests_df.empty:
            return jsonify([])
        
        tests_df = tests_df.where(pd.notnull(tests_df), None)
        tests = tests_df.to_dict('records')
        
        return jsonify(tests)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@rd_bp.route('/tests/recipe/<recipe_id>', methods=['GET'])
def get_tests_by_recipe(recipe_id):
    """Get tests for specific recipe"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        tests_df = excel_data.get('Tests', pd.DataFrame())
        if tests_df.empty:
            return jsonify([])
        
        recipe_tests = tests_df[tests_df['Recipe_ID'] == recipe_id]
        recipe_tests = recipe_tests.where(pd.notnull(recipe_tests), None)
        
        return jsonify(recipe_tests.to_dict('records'))
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Tasks endpoints
@rd_bp.route('/tasks', methods=['GET'])
def get_tasks():
    """Get all tasks"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        tasks_df = excel_data.get('Tasks', pd.DataFrame())
        if tasks_df.empty:
            return jsonify([])
        
        tasks_df = tasks_df.where(pd.notnull(tasks_df), None)
        tasks = tasks_df.to_dict('records')
        
        return jsonify(tasks)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@rd_bp.route('/tasks/project/<project_id>', methods=['GET'])
def get_tasks_by_project(project_id):
    """Get tasks for specific project"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        tasks_df = excel_data.get('Tasks', pd.DataFrame())
        if tasks_df.empty:
            return jsonify([])
        
        project_tasks = tasks_df[tasks_df['Project_ID'] == project_id]
        project_tasks = project_tasks.where(pd.notnull(project_tasks), None)
        
        return jsonify(project_tasks.to_dict('records'))
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Suppliers endpoints
@rd_bp.route('/suppliers', methods=['GET'])
def get_suppliers():
    """Get all suppliers"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        suppliers_df = excel_data.get('Suppliers', pd.DataFrame())
        if suppliers_df.empty:
            return jsonify([])
        
        suppliers_df = suppliers_df.where(pd.notnull(suppliers_df), None)
        suppliers = suppliers_df.to_dict('records')
        
        return jsonify(suppliers)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Equipment endpoints
@rd_bp.route('/equipment', methods=['GET'])
def get_equipment():
    """Get all equipment"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        equipment_df = excel_data.get('Equipment', pd.DataFrame())
        if equipment_df.empty:
            return jsonify([])
        
        equipment_df = equipment_df.where(pd.notnull(equipment_df), None)
        equipment = equipment_df.to_dict('records')
        
        return jsonify(equipment)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Costs endpoints
@rd_bp.route('/costs', methods=['GET'])
def get_costs():
    """Get all costs"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        costs_df = excel_data.get('Costs', pd.DataFrame())
        if costs_df.empty:
            return jsonify([])
        
        costs_df = costs_df.where(pd.notnull(costs_df), None)
        costs = costs_df.to_dict('records')
        
        return jsonify(costs)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@rd_bp.route('/costs/project/<project_id>', methods=['GET'])
def get_costs_by_project(project_id):
    """Get costs for specific project"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        costs_df = excel_data.get('Costs', pd.DataFrame())
        if costs_df.empty:
            return jsonify([])
        
        project_costs = costs_df[costs_df['Project_ID'] == project_id]
        project_costs = project_costs.where(pd.notnull(project_costs), None)
        
        return jsonify(project_costs.to_dict('records'))
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Analytics endpoints
@rd_bp.route('/analytics/project-performance', methods=['GET'])
def get_project_performance():
    """Get project performance analytics"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        projects_df = excel_data.get('Projects', pd.DataFrame())
        costs_df = excel_data.get('Costs', pd.DataFrame())
        
        if projects_df.empty:
            return jsonify({})
        
        # Calculate performance metrics
        performance_data = {
            'budget_utilization': [],
            'roi_analysis': [],
            'timeline_performance': []
        }
        
        for _, project in projects_df.iterrows():
            project_id = project['Project_ID']
            project_costs = costs_df[costs_df['Project_ID'] == project_id] if not costs_df.empty else pd.DataFrame()
            
            total_spent = project_costs['Amount'].sum() if not project_costs.empty else 0
            budget = project.get('Budget', 0) or 0
            
            performance_data['budget_utilization'].append({
                'project_name': project['Project_Name'],
                'budget': budget,
                'spent': total_spent,
                'utilization': (total_spent / budget * 100) if budget > 0 else 0
            })
            
            performance_data['roi_analysis'].append({
                'project_name': project['Project_Name'],
                'expected_roi': project.get('ROI_Target', 0) or 0,
                'investment': project.get('Investment_Required', 0) or 0,
                'status': project.get('Status', 'Unknown')
            })
        
        return jsonify(performance_data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@rd_bp.route('/analytics/recipe-nutrition', methods=['GET'])
def get_recipe_nutrition():
    """Get recipe nutrition analytics"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        recipes_df = excel_data.get('Recipes', pd.DataFrame())
        if recipes_df.empty:
            return jsonify([])
        
        nutrition_data = []
        for _, recipe in recipes_df.iterrows():
            nutrition_data.append({
                'recipe_name': recipe['Recipe_Name'],
                'calories': recipe.get('Calories_per_100g', 0) or 0,
                'protein': recipe.get('Protein_g', 0) or 0,
                'carbs': recipe.get('Carbs_g', 0) or 0,
                'fat': recipe.get('Fat_g', 0) or 0,
                'fiber': recipe.get('Fiber_g', 0) or 0
            })
        
        return jsonify(nutrition_data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Users endpoints
@rd_bp.route('/users', methods=['GET'])
def get_users():
    """Get all users"""
    try:
        excel_data = load_excel_data()
        if not excel_data:
            return jsonify({'error': 'Could not load data'}), 500
        
        users_df = excel_data.get('Users', pd.DataFrame())
        if users_df.empty:
            return jsonify([])
        
        users_df = users_df.where(pd.notnull(users_df), None)
        users = users_df.to_dict('records')
        
        return jsonify(users)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

