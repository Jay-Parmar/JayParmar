import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { profile } from '../../src/data/profile';

const html = readFileSync('dist/index.html', 'utf8');
const contact = html.slice(html.indexOf('id="contact"'), html.indexOf('<footer')).replace(/<script[\s\S]*?<\/script>/g, '');

describe('contact', () => {
  it('offers a return to the introduction at the end of the page', () => {
    expect(contact).toMatch(/<a[^>]*href="#top"[^>]*>\s*Back to top/);
  });

  it('invites people to get in touch', () => {
    expect(contact).toMatch(/<h2[^>]*id="contact-title"[^>]*>Get in touch<\/h2>/);
  });

  it('shows the address in full', () => {
    expect(contact.replace(/<[^>]+>/g, '')).toContain(profile.email);
  });

  it('makes the address itself the email link', () => {
    expect(contact).toMatch(new RegExp(`<a class="email"[^>]*href="mailto:${profile.email}"`));
  });

  it('ships the copy button hidden until a script finds a clipboard', () => {
    const button = contact.match(/<button[^>]*data-copy="([^"]*)"[^>]*>/);
    expect(button?.[1]).toBe(profile.email);
    expect(button?.[0]).toMatch(/\shidden(?=[\s>=])/);
  });

  it('has a polite live region to announce the copy', () => {
    expect(contact).toMatch(/<[^>]+aria-live="polite"/);
  });

  it('links to email, LinkedIn and GitHub', () => {
    expect(contact).toContain(`href="mailto:${profile.email}"`);
    expect(contact).toContain(`href="${profile.linkedin}"`);
    expect(contact).toContain(`href="${profile.github}"`);
  });
});
