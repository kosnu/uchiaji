import { expect, test } from '@playwright/test'

test('次回は自分版で作れ、元のレシピも残る', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('textbox', { name: '料理名' }).fill('しらすパスタ')
  await page.getByRole('textbox', { name: '材料・分量' }).fill('しらす、大葉、パスタ')
  await page.getByRole('textbox', { name: '作り方' }).fill('ゆでたパスタに具を混ぜる')
  await page.getByRole('button', { name: 'レシピを登録' }).click()
  await page.getByRole('button', { name: '自分版を作る' }).click()
  await page.getByRole('textbox', { name: '材料・分量' }).fill('しらす、パスタ')
  await page.getByRole('button', { name: '自分版を保存' }).click()

  await page.reload()
  await expect(page.getByRole('heading', { name: 'しらすパスタ' })).toBeVisible()
  await expect(page.getByText('自分版', { exact: true })).toBeVisible()
  await expect(page.getByText('しらす、パスタ', { exact: true })).toBeVisible()

  await page.getByRole('button', { name: '元のレシピを見る' }).click()
  await expect(page.getByText('しらす、大葉、パスタ', { exact: true })).toBeVisible()
})
