import { Act, Difficulty, Faction } from './faction.model';

describe('faction.model enums', () => {
  it('should expose expected faction values', () => {
    expect(Faction.JEDI).toBe('JEDI');
    expect(Faction.EMPIRE).toBe('EMPIRE');
    expect(Faction.MANDALORIAN).toBe('MANDALORIAN');
    expect(Faction.BOUNTY_HUNTER).toBe('BOUNTY_HUNTER');
  });

  it('should expose expected difficulty values', () => {
    expect(Difficulty.EASY).toBe('EASY');
    expect(Difficulty.NORMAL).toBe('NORMAL');
    expect(Difficulty.HARDCORE).toBe('HARDCORE');
  });

  it('should expose ordered act values', () => {
    expect(Act.ACT_1).toBe(1);
    expect(Act.ACT_2).toBe(2);
    expect(Act.ACT_3).toBe(3);
  });
});
