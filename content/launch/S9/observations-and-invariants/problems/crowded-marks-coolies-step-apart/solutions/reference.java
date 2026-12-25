import java.io.*;
import java.util.*;

public class Main {
    // Return the runs as a flat list l1, r1, l2, r2, ...
    static long[] settleMarks(int[] x, int[] c) {
        int n = x.length, top = 0;
        long[] lefts = new long[n], rights = new long[n], coolies = new long[n], totals = new long[n], gaps = new long[n];
        for (int i = 0; i < n; i++) {
            long count = c[i], total = (long) c[i] * x[i], left, gap, right;
            while (true) {
                long rest = total - count * (count - 1) / 2;
                left = Math.floorDiv(rest, count);
                gap = rest - left * count;
                right = left + count - 1 + (gap != 0 ? 1 : 0);
                if (top == 0 || rights[top - 1] < left) break;
                top--;
                count += coolies[top];  // viz: merge
                total += totals[top];
            }
            lefts[top] = left;
            rights[top] = right;
            coolies[top] = count;
            totals[top] = total;
            gaps[top++] = gap;  // viz: push
        }
        long[] out = new long[4 * top];
        int size = 0;
        for (int i = 0; i < top; i++) {
            int parts = gaps[i] != 0 ? 2 : 1;
            for (int p = 0; p < parts; p++) {
                long a = p == 0 ? lefts[i] : rights[i] - gaps[i] + 1;
                long z = parts == 2 && p == 0 ? rights[i] - gaps[i] - 1 : rights[i];
                if (size > 0 && out[size - 1] == a - 1) out[size - 1] = z;
                else {
                    out[size++] = a;
                    out[size++] = z;
                }
            }
        }
        return Arrays.copyOf(out, size);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        long[] runs = settleMarks(x, c);
        StringBuilder sb = new StringBuilder();
        sb.append(runs.length / 2).append('\n');
        for (int i = 0; i < runs.length; i += 2) sb.append(runs[i]).append(' ').append(runs[i + 1]).append('\n');
        System.out.print(sb);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
