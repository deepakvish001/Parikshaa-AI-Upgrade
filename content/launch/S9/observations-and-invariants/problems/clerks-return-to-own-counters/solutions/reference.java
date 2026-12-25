import java.io.*;
import java.util.*;

public class Main {
    // p[i - 1] is the clerk at counter i. Return {swaps, rotations}.
    static int[] restoreCounters(int[] p) {
        int n = p.length;
        boolean[] seen = new boolean[n];
        int odd = 0, even = 0, swaps = 0;
        for (int start = 0; start < n; start++) {
            if (seen[start]) continue;
            int length = 0;
            for (int at = start; !seen[at]; at = p[at] - 1) {
                seen[at] = true;
                length++;
            }
            if (length % 2 == 1) odd++;
            else even++;
            swaps = even % 2;  // viz: cycle
        }
        return new int[] {swaps, (n - odd - 2 * swaps) / 2};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        int[] answer = restoreCounters(p);
        System.out.println(answer[0] + " " + answer[1]);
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
