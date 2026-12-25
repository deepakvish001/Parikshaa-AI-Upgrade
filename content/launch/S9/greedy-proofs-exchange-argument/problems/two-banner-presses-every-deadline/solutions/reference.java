import java.io.*;
import java.util.*;

public class Main {
    static long leastBill(int[] t, int[] d, int[] x, int[] y) {
        int n = t.length;
        int[][] rows = new int[n][];
        int top = 0;
        for (int i = 0; i < n; i++) {
            rows[i] = new int[] {d[i], t[i], x[i], y[i]};
            top = Math.max(top, d[i]);
        }
        Arrays.sort(rows, (p, q) -> Integer.compare(p[0], q[0]));
        long none = 1000000000000L;
        long[] best = new long[top + 1];
        Arrays.fill(best, none);
        best[0] = 0;
        int total = 0;
        for (int[] row : rows) {
            int due = row[0], mins = row[1];
            long[] after = new long[top + 1];
            Arrays.fill(after, none);
            for (int a = 0; a <= Math.min(total, top); a++) {
                if (best[a] == none) continue;
                if (a + mins <= due) after[a + mins] = Math.min(after[a + mins], best[a] + row[2]);
                if (total - a + mins <= due) after[a] = Math.min(after[a], best[a] + row[3]);
            }
            best = after;
            total += mins;  // viz: banner
        }
        long answer = none;
        for (long v : best) answer = Math.min(answer, v);
        return answer == none ? -1 : answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], d = new int[n], x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            d[i] = in.nextInt();
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(leastBill(t, d, x, y));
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
