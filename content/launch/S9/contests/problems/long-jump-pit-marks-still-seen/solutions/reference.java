import java.io.*;
import java.util.*;

public class Main {
    // x[i] is the first cell of the mark of jump i. Return the visible cells of every jump.
    static long[] visibleCells(int n, int w, int[] x) {
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) keys[i] = (long) x[i] * 1000000 + i;
        Arrays.sort(keys);
        int[] before = new int[n];
        int[] after = new int[n];
        Arrays.fill(before, -1);
        Arrays.fill(after, -1);
        for (int k = 1; k < n; k++) {
            int a = (int) (keys[k - 1] % 1000000), b = (int) (keys[k] % 1000000);
            before[b] = a;
            after[a] = b;
        }
        long[] answer = new long[n];
        for (int i = 0; i < n; i++) {
            long low = x[i], high = (long) x[i] + w;
            int p = before[i], s = after[i];
            if (p >= 0) low = Math.max(low, (long) x[p] + w);
            if (s >= 0) high = Math.min(high, (long) x[s]);
            answer[i] = Math.max(0L, high - low);  // viz: look
            if (p >= 0) after[p] = s;
            if (s >= 0) before[s] = p;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int w = in.nextInt();
        int[] x = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        long[] answer = visibleCells(n, w, x);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < n; i++) text.append(answer[i]).append(i + 1 < n ? ' ' : '\n');
        System.out.print(text);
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
