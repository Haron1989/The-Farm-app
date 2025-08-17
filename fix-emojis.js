const fs = require('fs');

// Define the file path
const filePath = 'src/pages/Financial.tsx';

console.log('Starting emoji fix process...');

try {
    // Read the file
    let content = fs.readFileSync(filePath, 'utf8');

    console.log("Original file size:", content.length);

    // Simple string-based replacements for the most common corrupted patterns
    // We'll target specific patterns that we know are corrupted

    let replacementCount = 0;

    // Fix console.log with corrupted refresh emoji
    const consoleBefore = content.match(/console\.log\('.*Auto-refreshing financial data\.\.\.'\);/g);
    if (consoleBefore && consoleBefore.length > 0) {
        content = content.replace(/console\.log\('.*Auto-refreshing financial data\.\.\.'\);/g,
            "console.log('🔄 Auto-refreshing financial data...');");
        console.log('Fixed console.log refresh message');
        replacementCount++;
    }

    // Fix the icon mappings by replacing entire problematic sections
    // Fix getModuleIcon function
    const moduleIconPattern = /livestock:\s*'[^']*',/g;
    const moduleMatches = content.match(moduleIconPattern);
    if (moduleMatches && moduleMatches.length > 0) {
        content = content.replace(/livestock:\s*'[^']*',/, "livestock: '�',");
        content = content.replace(/sales:\s*'[^']*',/, "sales: '💰',");
        content = content.replace(/health:\s*'[^']*',/, "health: '🏥',");
        content = content.replace(/feed:\s*'[^']*',/, "feed: '🌾',");
        content = content.replace(/crop_production:\s*'[^']*',/, "crop_production: '🌱',");
        content = content.replace(/land_lease:\s*'[^']*',/, "land_lease: '🏞️',");
        content = content.replace(/equipment:\s*'[^']*',/, "equipment: '🔧',");
        content = content.replace(/breeding:\s*'[^']*',/, "breeding: '💕',");
        content = content.replace(/staff_payroll:\s*'[^']*',/, "staff_payroll: '👥',");
        content = content.replace(/milk_production:\s*'[^']*',/, "milk_production: '🥛',");
        content = content.replace(/utilities:\s*'[^']*',/, "utilities: '⚡',");
        content = content.replace(/transportation:\s*'[^']*',/, "transportation: '🚛',");
        content = content.replace(/insurance_premiums:\s*'[^']*',/, "insurance_premiums: '🛡️',");
        content = content.replace(/insurance_claims:\s*'[^']*',/, "insurance_claims: '🏆',");
        content = content.replace(/government_subsidies:\s*'[^']*',/, "government_subsidies: '🏛️',");
        content = content.replace(/maintenance:\s*'[^']*',/, "maintenance: '�',");
        content = content.replace(/training:\s*'[^']*',/, "training: '�',");
        content = content.replace(/compliance:\s*'[^']*',/, "compliance: '📋',");
        content = content.replace(/loan_payments:\s*'[^']*',/, "loan_payments: '�',");
        content = content.replace(/services:\s*'[^']*',/, "services: '🎓',");
        content = content.replace(/manual:\s*'[^']*'/, "manual: '✏️'");
        console.log('Fixed module icon mappings');
        replacementCount += 20;
    }

    // Fix getCategoryIcon function
    const categoryIconPattern = /veterinary:\s*'[^']*',/g;
    const categoryMatches = content.match(categoryIconPattern);
    if (categoryMatches && categoryMatches.length > 0) {
        content = content.replace(/veterinary:\s*'[^']*',/, "veterinary: '🏥',");
        content = content.replace(/sale:\s*'[^']*',/, "sale: '💰',");
        content = content.replace(/milk:\s*'[^']*',/, "milk: '🥛',");
        content = content.replace(/other:\s*'[^']*'/, "other: '📁'");
        console.log('Fixed category icon mappings');
        replacementCount += 4;
    }

    // Fix return statements with corrupted fallback icons
    content = content.replace(/return icons\[module as keyof typeof icons\] \|\| '[^']*';/,
        "return icons[module as keyof typeof icons] || '📁';");
    content = content.replace(/return icons\[category as keyof typeof icons\] \|\| '[^']*';/,
        "return icons[category as keyof typeof icons] || '📁';");

    console.log(`Total replacements made: ${replacementCount}`);

    // Write back the corrected content
    fs.writeFileSync(filePath, content, 'utf8');

    console.log("Character encoding cleanup completed successfully!");

} catch (error) {
    console.error('Error fixing emojis:', error);
}
