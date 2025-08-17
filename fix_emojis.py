#!/usr/bin/env python3
import re

# Define the file path
file_path = 'src/pages/Financial.tsx'

# Read the file
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

print("Original file size:", len(content))

# Simple pattern-based replacements for common corrupted sequences
# We'll use regex to find and replace the corrupted patterns
replacements = [
    # Console log refresh
    (r'console\.log\(\'[^\']*Auto-refreshing financial data\.\.\.\'\);', 
     "console.log('🔄 Auto-refreshing financial data...');"),
    
    # Module icons - livestock
    (r'livestock:\s*\'[^\']*\',', "livestock: '🐐',"),
    (r'sales:\s*\'[^\']*\',', "sales: '💰',"),
    (r'health:\s*\'[^\']*\',', "health: '🏥',"),
    (r'feed:\s*\'[^\']*\',', "feed: '🌾',"),
    (r'crop_production:\s*\'[^\']*\',', "crop_production: '�',"),
    (r'land_lease:\s*\'[^\']*\',', "land_lease: '🏞️',"),
    (r'equipment:\s*\'[^\']*\',', "equipment: '🔧',"),
    (r'breeding:\s*\'[^\']*\',', "breeding: '💕',"),
    (r'staff_payroll:\s*\'[^\']*\',', "staff_payroll: '👥',"),
    (r'milk_production:\s*\'[^\']*\',', "milk_production: '🥛',"),
    (r'utilities:\s*\'[^\']*\',', "utilities: '⚡',"),
    (r'transportation:\s*\'[^\']*\',', "transportation: '🚛',"),
    (r'insurance_premiums:\s*\'[^\']*\',', "insurance_premiums: '🛡️',"),
    (r'insurance_claims:\s*\'[^\']*\',', "insurance_claims: '🏆',"),
    (r'government_subsidies:\s*\'[^\']*\',', "government_subsidies: '🏛️',"),
    (r'maintenance:\s*\'[^\']*\',', "maintenance: '🔧',"),
    (r'training:\s*\'[^\']*\',', "training: '📚',"),
    (r'compliance:\s*\'[^\']*\',', "compliance: '📋',"),
    (r'loan_payments:\s*\'[^\']*\',', "loan_payments: '🏦',"),
    (r'services:\s*\'[^\']*\',', "services: '🎓',"),
    (r'manual:\s*\'[^\']*\'', "manual: '✏️'"),
    
    # Category icons
    (r'veterinary:\s*\'[^\']*\',', "veterinary: '🏥',"),
    (r'sale:\s*\'[^\']*\',', "sale: '�',"),
    (r'milk:\s*\'[^\']*\',', "milk: '�',"),
    (r'other:\s*\'[^\']*\'', "other: '�'"),
    
    # Return statements with corrupted icons
    (r'return icons\[module as keyof typeof icons\] \|\| \'[^\']*\';', 
     "return icons[module as keyof typeof icons] || '📁';"),
    (r'return icons\[category as keyof typeof icons\] \|\| \'[^\']*\';', 
     "return icons[category as keyof typeof icons] || '📁';"),
]

# Apply replacements
replacement_count = 0
for pattern, replacement in replacements:
    matches = re.findall(pattern, content)
    if matches:
        content = re.sub(pattern, replacement, content)
        print(f"Fixed {len(matches)} instances: {replacement[:30]}...")
        replacement_count += len(matches)

print(f"Total replacements made: {replacement_count}")

# Write back the corrected content
with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Character encoding cleanup completed successfully!")
