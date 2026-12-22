import inquirer from 'inquirer';

const ANSWER = /^(y|yes|n|no)$/i;

export function validate(value: string): true | string {
    return ANSWER.test(value.trim()) || 'Please answer y or n';
}

export default async function confirm(message: string): Promise<boolean> {
    const { answer } = await inquirer.prompt<{ answer: string }>({
        type: 'input',
        name: 'answer',
        message: `${message} (y/n)`,
        validate
    });

    return /^y/i.test(answer.trim());
}
