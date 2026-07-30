<template>
  <ToolLayout icon="💰" title="养老金计算器" description="估算退休后的每月养老金领取金额">
    <div class="tool-page">
      <div class="flex flex-wrap gap-3 items-end mb-4">
        <div>
          <label class="text-xs text-[var(--color-text-secondary)] block mb-1">当前年龄</label>
          <input type="number" v-model="currentAge" class="w-24 px-3 py-2 text-lg rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)]" placeholder="35" min="16" max="65" />
        </div>
        <div>
          <label class="text-xs text-[var(--color-text-secondary)] block mb-1">性别</label>
          <select v-model="gender" class="w-20 px-3 py-2 text-lg rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)]">
            <option value="male">男</option>
            <option value="female">女</option>
          </select>
        </div>
        <div>
          <label class="text-xs text-[var(--color-text-secondary)] block mb-1">月工资(元)</label>
          <input type="number" v-model="monthlySalary" class="w-28 px-3 py-2 text-lg rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)]" placeholder="8000" min="2000" max="100000" />
        </div>
        <div>
          <label class="text-xs text-[var(--color-text-secondary)] block mb-1">已缴年限</label>
          <input type="number" v-model="yearsPaid" class="w-24 px-3 py-2 text-lg rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)]" placeholder="10" min="0" max="45" />
        </div>
        <div>
          <label class="text-xs text-[var(--color-text-secondary)] block mb-1">社平工资</label>
          <input type="number" v-model="avgSalary" class="w-28 px-3 py-2 text-lg rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)]" placeholder="10000" min="3000" max="50000" />
        </div>
        <button @click="calc" class="btn btn-primary px-6 py-2 text-lg">计算</button>
      </div>

      <div v-if="result" class="p-4 bg-[var(--color-bg)] rounded-lg">
        <div class="text-center mb-4">
          <div class="text-sm text-[var(--color-text-secondary)]">预计每月养老金</div>
          <div class="text-4xl font-bold text-[var(--color-primary)]">{{ result.total }} 元</div>
        </div>
        <div class="grid grid-cols-2 gap-3 text-sm">
          <div class="p-3 rounded border border-[var(--color-border)]">
            <div class="text-xs text-[var(--color-text-secondary)]">基础养老金</div>
            <div class="text-lg font-bold">{{ result.basic }} 元</div>
          </div>
          <div class="p-3 rounded border border-[var(--color-border)]">
            <div class="text-xs text-[var(--color-text-secondary)]">个人账户养老金</div>
            <div class="text-lg font-bold">{{ result.personal }} 元</div>
          </div>
        </div>
        <div class="mt-4 text-xs text-[var(--color-text-secondary)] space-y-1">
          <p>📌 退休年龄：{{ result.retireAge }}岁（{{ result.retireYear }}年）</p>
          <p>📌 缴费年限：{{ result.totalYears }}年（含未缴{{ result.remainingYears }}年）</p>
          <p>📌 个人账户累计：{{ result.accountBalance }} 元</p>
          <p>📌 计发月数：{{ result.months }}个月</p>
          <p class="text-[var(--color-text-secondary)] mt-2">⚠️ 仅供参考，实际金额以当地社保局核算为准</p>
        </div>
      </div>

      <!-- 计算规则说明 -->
      <div class="mt-4 p-4 bg-[var(--color-bg)] rounded-lg border border-[var(--color-border)]">
        <div class="text-sm font-bold mb-3">📖 养老金计算规则</div>

        <div class="text-xs text-[var(--color-text-secondary)] space-y-3">
          <div>
            <div class="font-semibold text-[var(--color-text)] mb-1">一、养老金组成</div>
            <p>每月养老金 = <span class="text-[var(--color-primary)]">基础养老金</span> + <span class="text-[var(--color-primary)]">个人账户养老金</span></p>
          </div>

          <div>
            <div class="font-semibold text-[var(--color-text)] mb-1">二、基础养老金公式</div>
            <div class="p-2 bg-[var(--color-surface)] rounded font-mono text-sm">
              基础养老金 = (社平工资 + 社平工资 × 缴费指数) ÷ 2 × 缴费年限 × 1%
            </div>
            <ul class="mt-1 space-y-1">
              <li>• <b>社平工资</b>：退休时当地上年度在岗职工月平均工资</li>
              <li>• <b>缴费指数</b> = 本人月缴费工资 ÷ 社平工资（最低 0.6，最高 3.0）</li>
              <li>• <b>缴费年限</b>：累计实际缴费年限（含视同缴费年限）</li>
            </ul>
            <p class="mt-1">举例：社平工资 10000 元，你的工资 8000 元（指数 0.8），缴费 30 年</p>
            <p>基础养老金 = (10000 + 10000×0.8) ÷ 2 × 30 × 1% = <b>2700 元/月</b></p>
          </div>

          <div>
            <div class="font-semibold text-[var(--color-text)] mb-1">三、个人账户养老金公式</div>
            <div class="p-2 bg-[var(--color-surface)] rounded font-mono text-sm">
              个人账户养老金 = 个人账户累计储存额 ÷ 计发月数
            </div>
            <ul class="mt-1 space-y-1">
              <li>• <b>个人账户累计</b> = 月工资 × 8% × 12 × 缴费年限</li>
              <li>• <b>计发月数</b>：国家统一规定，60岁退休为 139 个月，65岁为 101 个月</li>
            </ul>
            <p class="mt-1">举例：月工资 8000 元，缴费 30 年，60 岁退休</p>
            <p>个人账户 = 8000 × 8% × 12 × 30 = 230,400 元</p>
            <p>个人账户养老金 = 230,400 ÷ 139 = <b>1,658 元/月</b></p>
          </div>

          <div>
            <div class="font-semibold text-[var(--color-text)] mb-1">四、延迟退休政策（2025年起渐进式）</div>
            <table class="w-full text-xs mt-1 border-collapse">
              <thead>
                <tr class="border-b border-[var(--color-border)]">
                  <th class="text-left py-1 pr-2">人群</th>
                  <th class="text-left py-1 pr-2">原退休年龄</th>
                  <th class="text-left py-1 pr-2">新退休年龄</th>
                  <th class="text-left py-1">调整方式</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-[var(--color-border)]">
                  <td class="py-1 pr-2">男职工</td>
                  <td class="py-1 pr-2">60 岁</td>
                  <td class="py-1 pr-2">63 岁</td>
                  <td class="py-1">每4个月延迟1个月</td>
                </tr>
                <tr class="border-b border-[var(--color-border)]">
                  <td class="py-1 pr-2">女干部</td>
                  <td class="py-1 pr-2">55 岁</td>
                  <td class="py-1 pr-2">58 岁</td>
                  <td class="py-1">每4个月延迟1个月</td>
                </tr>
                <tr>
                  <td class="py-1 pr-2">女工人</td>
                  <td class="py-1 pr-2">50 岁</td>
                  <td class="py-1 pr-2">55 岁</td>
                  <td class="py-1">每4个月延迟1个月</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <div class="font-semibold text-[var(--color-text)] mb-1">五、计发月数表（部分）</div>
            <table class="w-full text-xs mt-1 border-collapse">
              <thead>
                <tr class="border-b border-[var(--color-border)]">
                  <th class="text-left py-1 pr-2">退休年龄</th>
                  <th class="text-left py-1 pr-2">计发月数</th>
                  <th class="text-left py-1 pr-2">退休年龄</th>
                  <th class="text-left py-1 pr-2">计发月数</th>
                  <th class="text-left py-1">退休年龄</th>
                  <th class="text-left py-1">计发月数</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-[var(--color-border)]">
                  <td class="py-1 pr-2">50 岁</td><td class="py-1 pr-2">195</td>
                  <td class="py-1 pr-2">55 岁</td><td class="py-1 pr-2">170</td>
                  <td class="py-1 pr-2">60 岁</td><td class="py-1">139</td>
                </tr>
                <tr class="border-b border-[var(--color-border)]">
                  <td class="py-1 pr-2">51 岁</td><td class="py-1 pr-2">190</td>
                  <td class="py-1 pr-2">56 岁</td><td class="py-1 pr-2">164</td>
                  <td class="py-1 pr-2">61 岁</td><td class="py-1">132</td>
                </tr>
                <tr class="border-b border-[var(--color-border)]">
                  <td class="py-1 pr-2">52 岁</td><td class="py-1 pr-2">185</td>
                  <td class="py-1 pr-2">57 岁</td><td class="py-1 pr-2">158</td>
                  <td class="py-1 pr-2">62 岁</td><td class="py-1">125</td>
                </tr>
                <tr class="border-b border-[var(--color-border)]">
                  <td class="py-1 pr-2">53 岁</td><td class="py-1 pr-2">180</td>
                  <td class="py-1 pr-2">58 岁</td><td class="py-1 pr-2">152</td>
                  <td class="py-1 pr-2">63 岁</td><td class="py-1">117</td>
                </tr>
                <tr class="border-b border-[var(--color-border)]">
                  <td class="py-1 pr-2">54 岁</td><td class="py-1 pr-2">175</td>
                  <td class="py-1 pr-2">59 岁</td><td class="py-1 pr-2">145</td>
                  <td class="py-1 pr-2">64 岁</td><td class="py-1">109</td>
                </tr>
                <tr>
                  <td class="py-1 pr-2">—</td><td class="py-1 pr-2">—</td>
                  <td class="py-1 pr-2">—</td><td class="py-1 pr-2">—</td>
                  <td class="py-1 pr-2">65 岁</td><td class="py-1">101</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="mt-2 pt-2 border-t border-[var(--color-border)]">
            <p>⚠️ <b>说明</b>：本工具为估算参考，未考虑工资增长、利息收益、政策调整等因素。实际养老金以当地社保局核定为准。</p>
          </div>
        </div>
      </div>
    </div>
  </ToolLayout>
</template>

<script setup>
import ToolLayout from "../components/ToolLayout.vue";
import { ref } from "vue";

const currentAge = ref(35);
const gender = ref("male");
const monthlySalary = ref(8000);
const yearsPaid = ref(10);
const avgSalary = ref(10000);
const result = ref(null);

// 计发月数表
const monthsTable = {
  40: 233, 41: 230, 42: 226, 43: 223, 44: 220, 45: 216, 46: 212, 47: 208, 48: 204, 49: 199,
  50: 195, 51: 190, 52: 185, 53: 180, 54: 175, 55: 170, 56: 164, 57: 158, 58: 152, 59: 145,
  60: 139, 61: 132, 62: 125, 63: 117, 64: 109, 65: 101
};

// 延迟退休年龄（2025年起渐进式）
function getRetireAge(g, birthYear) {
  if (g === "male") {
    if (birthYear <= 1964) return 60;
    if (birthYear >= 1976) return 63;
    const extra = Math.min(Math.floor((birthYear - 1964) * 12 / 4), 36);
    return 60 + extra / 12;
  } else {
    if (birthYear <= 1974) return 50;
    if (birthYear >= 1984) return 55;
    const extra = Math.min(Math.floor((birthYear - 1974) * 12 / 4), 60);
    return 50 + extra / 12;
  }
}

function calc() {
  if (!currentAge.value || !monthlySalary.value || !avgSalary.value) return;

  const age = currentAge.value;
  const salary = monthlySalary.value;
  const paid = yearsPaid.value;
  const avg = avgSalary.value;
  const g = gender.value;
  const birthYear = new Date().getFullYear() - age;

  const retireAge = getRetireAge(g, birthYear);
  const remainingYears = Math.max(retireAge - age, 0);
  const totalYears = paid + remainingYears;

  const contribIndex = Math.min(salary / avg, 3);
  const basicPension = Math.round((avg + avg * contribIndex) / 2 * totalYears * 0.01);

  const accountBalance = Math.round(salary * 0.08 * 12 * totalYears);
  const months = monthsTable[Math.round(retireAge)] || 139;
  const personalPension = Math.round(accountBalance / months);

  result.value = {
    total: basicPension + personalPension,
    basic: basicPension,
    personal: personalPension,
    retireAge: Math.round(retireAge * 10) / 10,
    retireYear: new Date().getFullYear() + remainingYears,
    totalYears,
    remainingYears: Math.round(remainingYears * 10) / 10,
    accountBalance,
    months
  };
}
</script>
