import java.io.*;
import java.util.*;

public class Main {
    static long[] bestCancel(int[] fry, int[] soak) {
        int n = fry.length;
        long[][] order = new long[n][];
        for (int i = 0; i < n; i++)
            order[i] = fry[i] <= soak[i] ? new long[] {0, fry[i], i} : new long[] {1, -soak[i], i};
        Arrays.sort(order, (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        long rest = 0, fried = 0;
        for (int x : soak) rest += x;
        long[] value = new long[n], after = new long[n + 1];
        for (int k = 0; k < n; k++) {
            int i = (int) order[k][2];
            fried += fry[i];
            value[k] = fried + rest;  // viz: corner
            rest -= soak[i];
        }
        for (int k = n - 1; k >= 0; k--) after[k] = Math.max(after[k + 1], value[k]);
        long before = 0, bestFinish = Long.MAX_VALUE, which = 0;
        for (int k = 0; k < n; k++) {
            int i = (int) order[k][2];
            long finish = 0;
            if (k > 0) finish = before - soak[i];
            if (k < n - 1) finish = Math.max(finish, after[k + 1] - fry[i]);
            if (finish < bestFinish || (finish == bestFinish && i + 1 < which)) {
                bestFinish = finish;
                which = i + 1;
            }
            before = Math.max(before, value[k]);
        }
        return new long[] {bestFinish, which};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] fry = new int[n], soak = new int[n];
        for (int i = 0; i < n; i++) {
            fry[i] = in.nextInt();
            soak[i] = in.nextInt();
        }
        long[] answer = bestCancel(fry, soak);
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
