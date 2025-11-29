import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get template directory (in the package, not dist)
const getTemplateDir = () => {
  // When running from compiled dist (installed package or after build)
  // __dirname will be dist/, so templates should be at ../templates
  const distTemplateDir = path.join(__dirname, '..', 'templates', 'default');
  if (fs.existsSync(distTemplateDir)) {
    return distTemplateDir;
  }
  // When running from source (development)
  const srcTemplateDir = path.join(__dirname, '..', '..', 'templates', 'default');
  if (fs.existsSync(srcTemplateDir)) {
    return srcTemplateDir;
  }
  // Fallback - try to find it relative to current working directory
  throw new Error(`Template directory not found. Looked in:
    - ${distTemplateDir}
    - ${srcTemplateDir}`);
};

export async function createApp(projectName: string) {
  const projectPath = path.resolve(projectName);
  const projectDir = path.basename(projectPath);

  console.log(chalk.cyan(`Creating a new Impeller app in ${chalk.green(projectPath)}...`));
  console.log();

  // Check if directory already exists
  if (fs.existsSync(projectPath)) {
    const { overwrite } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'overwrite',
        message: `Directory ${projectDir} already exists. Overwrite?`,
        default: false,
      },
    ]);

    if (!overwrite) {
      console.log(chalk.yellow('Aborted.'));
      process.exit(0);
    }

    console.log(chalk.yellow(`Removing existing directory...`));
    fs.removeSync(projectPath);
  }

  // Create project directory
  fs.ensureDirSync(projectPath);

  // Get template directory
  const templateDir = getTemplateDir();

  if (!fs.existsSync(templateDir)) {
    throw new Error(`Template directory not found: ${templateDir}`);
  }

  // Copy template files
  console.log(chalk.cyan('Copying template files...'));
  await copyTemplateFiles(templateDir, projectPath, projectDir);

  // Ask about installing dependencies
  const { installDeps } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'installDeps',
      message: 'Install dependencies?',
      default: true,
    },
  ]);

  if (installDeps) {
    console.log(chalk.cyan('Installing dependencies...'));
    console.log();
    try {
      execSync('npm install', {
        cwd: projectPath,
        stdio: 'inherit',
      });
    } catch (error) {
      console.error(chalk.red('Failed to install dependencies.'));
      console.error(chalk.yellow('You can install them manually by running:'));
      console.error(chalk.cyan(`  cd ${projectDir} && npm install`));
    }
  }

  // Ask about initializing git
  const { initGit } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'initGit',
      message: 'Initialize git repository?',
      default: true,
    },
  ]);

  if (initGit) {
    console.log(chalk.cyan('Initializing git repository...'));
    try {
      execSync('git init', { cwd: projectPath, stdio: 'ignore' });
      execSync('git add .', { cwd: projectPath, stdio: 'ignore' });
      execSync('git commit -m "Initial commit from create-impeller-app"', {
        cwd: projectPath,
        stdio: 'ignore',
      });
    } catch (error) {
      // Git might not be installed or directory might not be a git repo
      // This is not critical, so we continue
    }
  }

  // Success message
  console.log();
  console.log(chalk.green('Success! Created'), chalk.cyan(projectDir), chalk.green('at'), chalk.cyan(projectPath));
  console.log();
  console.log(chalk.cyan('Inside that directory, you can run several commands:'));
  console.log();
  console.log(chalk.yellow('  npm run dev'));
  console.log(chalk.gray('    Starts the development server.'));
  console.log();
  console.log(chalk.yellow('  npm run build'));
  console.log(chalk.gray('    Bundles the app for production.'));
  console.log();
  console.log(chalk.yellow('  npm run preview'));
  console.log(chalk.gray('    Previews the production build.'));
  console.log();
  console.log(chalk.cyan('We suggest that you begin by typing:'));
  console.log();
  console.log(chalk.yellow(`  cd ${projectDir}`));
  if (!installDeps) {
    console.log(chalk.yellow('  npm install'));
  }
  console.log(chalk.yellow('  npm run dev'));
  console.log();
}

async function copyTemplateFiles(templateDir: string, targetDir: string, projectName: string) {
  const files = await fs.readdir(templateDir, { withFileTypes: true });

  for (const file of files) {
    const sourcePath = path.join(templateDir, file.name);
    const targetPath = path.join(targetDir, file.name);

    if (file.isDirectory()) {
      await fs.ensureDir(targetPath);
      await copyTemplateFiles(sourcePath, targetPath, projectName);
    } else {
      let content = await fs.readFile(sourcePath, 'utf-8');

      // Replace template variables
      content = content.replace(/\{\{PROJECT_NAME\}\}/g, projectName);

      // Handle .template files - remove .template extension
      if (file.name.endsWith('.template')) {
        const newName = file.name.replace(/\.template$/, '');
        await fs.writeFile(path.join(targetDir, newName), content, 'utf-8');
      } else {
        await fs.writeFile(targetPath, content, 'utf-8');
      }
    }
  }
}
